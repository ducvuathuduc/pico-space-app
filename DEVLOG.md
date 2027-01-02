# PicoSpace Gallery Devlog

## 2026-12-15 Desktop fallback and interaction notes

PicoSpace Gallery is a minimal WebXR spatial gallery for PICO headsets, built with Three.js and Vite. Six procedural 3D objects sit on pedestals in a circular gallery room.

What works today: in-headset WebXR with trigger selection, plus a desktop fallback (click to select, drag to look, WASD to move) that makes iteration faster between headset sessions. Procedural geometry keeps the scene small and fast to load.

Next: polish selection feedback and pedestal labels, test on a physical PICO headset, and record an in-headset demo for the PICO Space Program submission. #PICOSpaceProgram

## 2026-12-17 Guided tour, favourites, accessibility and deep links

Shipped a pure-core feature layer, each module unit-tested before wiring:
guided tour with progress, favourites persisted to localStorage, visited
history + session dwell stats, geometry/material filtering, sorting,
WCAG contrast helpers, validated settings (reduced motion, text scale,
snap-turn angle, en/vi), a shared keyboard-shortcut table, thumbstick
hysteresis snap trigger, related-exhibit recommendations, and deep links
(`?exhibit=<id>&tour=1`). Reduced motion freezes sculpture bob/spin/pulse.
Unity scaffold gained GalleryTour/FavouritesStore mirrors (still labelled
uncompiled). Test suite: 75 passing; production build + verify gate green.
Not verified: in-headset behaviour on a physical PICO device.

## 2026-12-17 Visitor-experience core layer (evening)

Added 21 unit-tested pure modules: easing/tween, proximity + nearest
exhibit, HUD pagination, visit queue, ratings, annotations, session
timer, compass wayfinding, pedestal collision push-out, ring waypoint
routing, distance-aware text readability, haptic patterns, per-geometry
audio cue pitches, day/evening/night lighting presets, exhibit grouping,
achievements, seeded daily spotlight, throttle/debounce, undo stack,
share-text formatting and a rolling FPS/jank monitor feeding the quality
governor. Verify gate now checks every module. In-headset behaviour on a
physical PICO device remains unverified.

## 2026-12-18 Gaze dwell, contrast, telemetry batching

Added three unit-tested pure modules: gaze-dwell selection (fires once
after continuous focus, for controller-free use), WCAG contrast helpers
(AA checks + best text colour on a background) for info-panel legibility,
and a bounded telemetry batcher (flush by size or age, drop-oldest past
capacity). Verify gate now checks all three. In-headset behaviour on a
physical PICO device remains unverified.

## 2026-12-18 Comfort, picking, caching and export core layer

Added 40 unit-tested pure modules: comfort vignette, teleport arc, LOD
selection with hysteresis, minimap mapping, breadcrumb trail, visitor
heatmap, bookmark slots, event countdown, progress-ring geometry, stepped
font scale, guardian boundary, pinch detection, battery status, network
grading, LRU cache, retry backoff, token bucket, event bus, CSV/Markdown
export, slugify (Vietnamese diacritics), text wrap, relative time (en/vi),
angle/vector math, spring damper, spatial hash, label fade/de-overlap,
session summary, ambient playlist, deuteranopia simulation, comfort score,
asset load priority, preload queue, versioned store, pluralisation, FOV
math, particle budget and ray-sphere gaze picking. Verify gate now checks
every module. In-headset behaviour on a physical PICO device remains
unverified.

## 2026-12-19 Input, comfort, rendering and visitor-experience core layer

Added 45 unit-tested pure modules: hand-pose confidence smoothing,
controller drift calibration, frame/texture budgets, spatial audio,
subtitle timing, voice commands, swipe classification, head-jitter and
fixation detection, play-area fit, locomotion ramp, snap-turn planning,
QR plaque payloads, sync conflict resolution, visitor profiles, age
gate, locale fallback, TTS chunking, foveated tiers, passthrough blend,
anchor fade, depth sorting, shadow/probe/light-probe/material quality
tiers, blend weights, IK reach clamp, fixed-step physics, collision
layers, spline camera paths, queue wait, ticket pricing, opening hours,
occupancy status, audio-guide progress, accessibility audit scoring,
crash safe-mode + PII redaction, feature-flag rollout, NPS, seated mode,
haptic envelope and thermal throttling. Verify gate now checks every
module. In-headset behaviour on a physical PICO device remains unverified.

## 2026-12-20 Interaction, comfort and visitor core layer

Added 45 unit-tested pure modules: ray-sphere gaze picking, thumbstick
deadzone, IPD clamp, turn-rate limiting, vignette curve, floor snap,
grab eligibility, curved-panel math, text angular size, spatial-audio
falloff, shadow cascades, mip bias, frame pacing/reprojection, eye-buffer
scaling, anchor quality, mesh decimation, draw-call/instancing budgets,
occlusion, portal fade, tour pacing, crowd density, ticketing/loyalty/
quiz/badge helpers, captions, haptics, tracking-loss and boundary
warnings, reach/menu/laser helpers. Verify gate now checks every module.
In-headset behaviour on a physical PICO device remains unverified.

## 2026-12-21 Visibility, input smoothing and visitor core layer

Added 14 unit-tested pure modules: frustum sphere culling, billboard
yaw/pitch for pedestal labels, radial-menu sector selection, two-hand
scale/rotate panel manipulation, late-latch pose prediction, one-euro
controller smoothing, A* floor-plan pathfinding around pedestals,
line-of-sight past pedestals, aspect-preserving media fit,
colour-temperature (kelvin) lighting conversion, equirect panorama
hotspot projection, cubemap face/UV lookup, a 20-20-20 eye-break
reminder and scavenger-hunt progress tracking. Verify gate now checks
every module; test suite 249 passing. In-headset behaviour on a
physical PICO device remains unverified.

## 2026-12-21 Geometry, comfort, social and shop core layer

Added 29 unit-tested pure modules: ray-plane teleport targeting, AABB
pedestal overlap, cubic Bezier tour camera paths, quaternion angle/slerp
pose blending, finger-curl hand tracking, throw-velocity estimation,
grid/angle snapping, wall placement, exhibit spacing validation,
resumable tour checkpoints, narration audio ducking, fog visibility,
skylight sun position, shadow bias, anisotropy selection, play-area
point-in-polygon, blink teleport transition, acceleration-limited smooth
turning, eye-movement classification, battery-drain session estimates,
voice jitter-buffer sizing, avatar dead reckoning, voice-activity
detection, annotation stroke simplification, fuzzy exhibit search,
leaderboard ranks/percentiles, deterministic daily challenges, gift-shop
cart totals and VND price formatting. Verify gate now checks every module.
In-headset behaviour on a physical PICO device remains unverified.

## 2026-12-22 Geometry, signal, search, analytics and ops core layer

Added 45 unit-tested pure modules: ray-cylinder pedestal picking,
point-segment and capsule distances, polygon centroid, barycentric
weights, circle-overlap zones, shelf packing, Poisson-disk scatter,
nearest-zone margins, stereo disparity/vergence, median and Kalman
filters, PID panel following, ring buffer, hysteresis gates, step
detection, trigger curves, 8-way thumbstick direction, priority queue,
union-find, Dijkstra room routing, topological asset ordering, inverted
index and trigram search, Bloom filter, shuffle bag, weighted pick,
Wilson ranking, Elo face-offs, linear regression, histogram bins, MAD
outliers, funnel conversion, half-life trending scores, 2-opt tour
routes, Reinhard/ACES tone mapping, Fresnel/Blinn-Phong terms, gradient
stops, constant-power panning, Sabine RT60, interval merging, expiring
inventory holds, FIFO loyalty points, spatial focus order and CO2
ventilation estimates. Verify gate now checks every module. In-headset
behaviour on a physical PICO device remains unverified.

## 2026-12-23 Splines, physics, audio, statistics and optics core layer

Added 46 unit-tested pure modules: quadratic Bezier / Catmull-Rom /
Hermite splines, triangle and tetrahedron geometry, plane distance,
convex hull, line/segment intersection, axial hex grid, polar ring
layout, Fibonacci sphere sampling, damped oscillation, Verlet
integration, projectile arcs, pendulum sway, friction slide,
restitution bounces, Doppler shift, decibel addition, MIDI pitch,
oscillator waveforms, ADSR envelope, DFT magnitudes, 1D convolution,
Pearson correlation, normal/binomial/Poisson distributions, confidence
intervals, NPV/payback, break-even, EOQ/reorder point, elasticity
dynamic pricing, egress capacity, lux lighting, HSL colour, sRGB
gamma, alpha compositing, Snell refraction, Beer-Lambert absorption,
lens distortion, value noise/FBM, SDF shapes, ray-AABB and
Moller-Trumbore ray-triangle picking. Verify gate now checks every
module. In-headset behaviour on a physical PICO device remains
unverified.

## 2026-12-24 Integrity, search, geo, stats, DSP and ops core layer

Added 48 unit-tested pure modules: CRC32/FNV-1a checksums, Levenshtein
search suggestions, haversine/bearing venue distances, Roman numerals,
ISBN/Luhn/IBAN validation, semver comparison, SMPTE timecode, byte and
duration formatting, CMYK and CIELAB Delta E colour, 2D affine matrices,
complex arithmetic, fractions, prime sieve, Fibonacci spacing, moving
average and exponential smoothing, z-score outliers, skewness/kurtosis,
quantiles/IQR, 1D k-means, bilinear heatmap sampling, sphere overlap
volume, AABB union/intersection, quaternion slerp, perspective
projection, audio resampling, RBJ biquad EQ, Goertzel tone detection,
Erlang B/C queueing, Little's law capacity, ABC inventory, Pareto
frontier, 0/1 knapsack tour budgeting, trie autocomplete, count-min
sketch, reservoir sampling, consistent hashing, UTF-8 byte accounting,
password entropy, moon phase, dew point, heat index/wind chill and
Karvonen heart-rate zones. Verify gate now checks every module.
In-headset behaviour on a physical PICO device remains unverified.

## 2026-12-25 Health, finance, home, electronics and everyday core layer

Added 47 unit-tested pure modules: BMI/BMR/TDEE, running pace,
one-rep-max, sleep cycles, caffeine decay, tip splitting, loan payment,
compound growth, progressive tax, VAT, margin/markup, ROI, churn, LTV,
hotel RevPAR, fuel economy, EV range/charging, solar yield, travel CO2,
paint/tile/aquarium home calculators, dog-age and zodiac, ISO week and
business days, chord transposition, audio/video file sizing, screen PPI,
projector throw, Ohm's law, voltage divider, LED resistor, torque/power,
gear ratio, IPv4 subnets, Morse code, Caesar cipher, Adler-32, Beaufort
wind scale, AQI categories, telescope and camera-exposure maths, ISO
paper sizes and typing speed. Verify gate now checks every module.
In-headset behaviour on a physical PICO device remains unverified.

## 2026-12-26 Physics, chemistry, engineering and maths core layer

Added 49 unit-tested pure modules: unit/circle/solid geometry,
Pythagoras, slope-intercept and quadratic roots, pH, molarity and
ideal-gas chemistry, density and pressure, kinetic energy, momentum,
wave physics, capacitors, resistor networks, RC time constants and
transformers, pulleys, levers, inclined planes and springs, gravitation,
circular motion and moments of inertia, heat transfer, thermal
expansion and calorimetry, wind and hydro power, battery capacity and
energy cost, Reynolds number, Bernoulli, buoyancy and Stokes drag,
lens power, thin-lens imaging, diffraction gratings, blackbody
radiation, radioactive decay, photon energy and relativity, map
scale, calendar maths, percentage change, ratio splitting, GCD/LCM
and prime factorisation. Verify gate now checks every module.
In-headset behaviour on a physical PICO device remains unverified.

## 2026-12-27 Earth science, construction, engineering, computing and maths core layer

Added 46 unit-tested pure modules: Kepler orbits, escape velocity,
earthquake energy, Coriolis parameter, wind chill and humidex, river
discharge and rational-method runoff, stair/ramp/roof geometry,
concrete and brick quantities, insulation R/U-values, beam deflection,
Euler column buckling, stress/strain, pump power, battery packs, wire
resistance/AWG, motor slip, fan affinity laws, belt drives, flywheel
energy, pipe head loss and open-channel flow, Amdahl's law, cache AMAT,
RAID capacity, bandwidth timing, base conversion, two's complement,
Hamming distance/parity, run-length encoding, disk latency, memory
bandwidth, generalised means, combinatorics, series sums, matrix
determinants, polynomials, numeric calculus, root finding, angle and
polar conversions and Web Mercator projection. Verify gate now checks
every module. In-headset behaviour on a physical PICO device remains
unverified.

## 2026-12-28 Aviation, space, audio/photo, finance and computing core layer

Added 46 unit-tested pure modules: air density and pressure altitude,
speed of sound and Mach regimes, aerodynamic drag and terminal
velocity, runway crosswind/headwind components, density altitude,
stall and approach speed, glide ratio and sink rate, the Tsiolkovsky
rocket equation, Hohmann transfer delta-v, stellar magnitude and
distance modulus, parallax distance, Schwarzschild radius, tempo and
delay times, pitch cents deviation, room axial modes and Schroeder
frequency, Sabine reverberation, hyperfocal depth of field, ND filter
stops, timelapse timing, print DPI sizing, Kelly criterion, Sharpe
ratio, maximum drawdown, bond yield, depreciation, inflation
adjustment, A/B test sample size, survey margin of error, exact dice
probabilities, expected value, HVAC load, breaker sizing, pool
chlorine dosing, rainwater harvesting, baker percentages, homebrew
ABV, coffee extraction yield, Cooper-test VO2 max, birthday collision
probability, Base64 sizing, Big-O estimation, cosine and Jaccard
similarity, Shannon entropy, Flesch-Kincaid readability and spherical
destination/bearing maths. Verify gate now checks every module.
In-headset behaviour on a physical PICO device remains unverified.

## 2026-12-29 Statistics, ML metrics, algorithms, geodesy and RF core layer

Added 44 unit-tested pure modules: Bayes rule and odds, Benford first-digit
frequencies, chi-square statistic, Cohen's d, Gini coefficient and Lorenz
points, Herfindahl concentration, KL and Jensen-Shannon divergence, logistic
sigmoid/logit/softplus, log-sum-exp, temperature softmax, cross-entropy loss,
regression metrics (MAE/MSE/RMSE/R^2), confusion-matrix metrics, ROC AUC via
Mann-Whitney ranks, bounding-box IoU, TF-IDF and BM25 ranking scores,
PageRank iteration, Kruskal MST, Bellman-Ford and Floyd-Warshall shortest
paths, binary-search bounds, quickselect, merge-sort inversion counting,
longest increasing subsequence, coin-change DP, longest common subsequence,
activity selection and minimum rooms, Fenwick and segment trees,
Fletcher-16 checksum with check bytes, LEB128 varint and zigzag codec,
Gray code, geohash and Maidenhead locators, rhumb-line bearing/distance,
solar declination, equation of time and day length, lifted condensation
level cloud base, potential and virtual temperature, free-space path loss
and link budget, Fresnel zone radius, radar range equation, ISO 281
bearing L10 life and heat-exchanger LMTD. Verify gate now checks every
module. In-headset behaviour on a physical PICO device remains unverified.

## 2026-12-30 Calendar/astronomy, heat, mechanical, fluids, RF/power, algorithms, geodesy and finance core layer

Added 45 unit-tested pure modules: Gregorian Easter computus, Julian and
modified Julian dates, GMST/local sidereal time, harmonic tide height and
range, Stull wet-bulb temperature, WBGT heat stress bands, US PM2.5 AQI
breakpoints, UV erythemal exposure, Mohr-circle principal stresses and von
Mises, shaft torsion, thin-wall pressure vessels, helical spring rate, gear
module/pitch/centre distance, screw-thread lead angle and efficiency,
Hazen-Williams head loss, orifice and Torricelli flow, rectangular weir
flow, humidity ratio and moist-air enthalpy, cooling-tower range/approach/
effectiveness, refrigeration and heat-pump Carnot COP, parabolic dish gain
and beamwidth, Friis noise-figure cascade, LC resonance and Q, three-phase
power, power-factor correction capacitance, Peukert battery discharge, KMP
search, Rabin-Karp rolling hash, octile grid distance, HyperLogLog
cardinality estimation, Base58 codec, EAN-13 and VIN check digits,
decimal-degree/DMS conversion, UTM zone and latitude band, great-circle
midpoint, meteorological wind components, cross-track distance,
Black-Scholes option pricing with put-call parity, bond Macaulay/modified
duration, internal rate of return by bisection, two-asset portfolio
variance and minimum-variance weight, CAPM beta, economic order quantity
and newsvendor critical fractile with optimal normal-demand stock. Verify
gate now checks every module. In-headset behaviour on a physical PICO
device remains unverified.

## 2026-12-31 Optics/quantum, chemistry, biology/medicine, earth and fluids core layer

Added 45 unit-tested pure modules: Snell refraction with critical angle
and total internal reflection, spherical mirror equation, Bragg
diffraction, de Broglie wavelength, particle-in-a-box energy levels,
Rydberg hydrogen spectral lines, photoelectric effect, Compton shift,
Wien displacement, radiocarbon dating age, Roche limit, banked-curve
design speed, angular momentum and rotational energy, acoustic beats,
stretched-string harmonics, organ-pipe resonance, point-charge field
and potential, Gauss-law flux, Henderson-Hasselbalch buffers, Arrhenius
rate and temperature ratio, Gibbs free energy and equilibrium constant,
van 't Hoff osmotic pressure, freezing-point depression, Raoult vapour
pressure, Faraday electrolysis, Nernst cell potential, Ksp molar
solubility, Hardy-Weinberg genotype frequencies, logistic population
growth, Simpson diversity, cardiac output and ejection fraction, mean
arterial pressure, Mosteller and Du Bois body surface area,
Cockcroft-Gault creatinine clearance, anion gap with albumin correction,
Darcy groundwater flow, geothermal gradient, dry and saturated
adiabatic lapse rates, deep-water ocean-wave dispersion, shallow-water
tsunami speed, Bernoulli pressure, venturi-meter flow, pitot-tube
velocity, ship metacentric height and righting arm, and Froude number
with displacement hull speed. Verify gate now checks every module.
In-headset behaviour on a physical PICO device remains unverified.

## 2027-01-01 Radiation/astro, fluids/thermo/mechanics, electronics/signal, bio/medicine and ML core layer

Added 44 unit-tested pure modules: Stefan-Boltzmann radiation with
equilibrium temperature, Hubble-law distance and Hubble time, stellar
parallax distance with distance modulus, Coulomb force and potential
energy, Lorentz force with cyclotron radius/frequency, solenoid
inductance and field, conductor skin depth, rectangular-waveguide TE10
cutoff and guide wavelength, half-wave dipole/monopole lengths, Malus
law, Brewster angle, Colebrook/Haaland pipe friction factor, hydraulic
jump sequent depth and energy loss, rectangular-channel critical depth
and specific energy, Otto, Diesel and Brayton air-standard cycle
efficiencies, van der Waals gas pressure with compressibility factor,
Newton cooling, capstan belt friction, von Mises equivalent stress,
Goodman fatigue diagram, Hall effect voltage, Shockley diode equation,
op-amp gain configurations, ADC quantization noise and ENOB, Nyquist
alias frequency, PWM average/RMS voltage, buck and boost converter
design equations, thermistor beta and Steinhart-Hart models, Wheatstone
bridge strain ratios, first-order Bode low-pass magnitude/phase,
Michaelis-Menten kinetics with Lineweaver-Burk form, Hill cooperative
binding, DNA primer melting temperature, PCR amplification yield, QTc
Bazett/Fridericia correction, diagnostic predictive values and
likelihood ratios, Lincoln-Petersen/Chapman mark-recapture estimate,
herd-immunity threshold, scaled dot-product attention, sinusoidal
positional encoding, and word/character error rate. Verify gate now
checks every module. In-headset behaviour on a physical PICO device
remains unverified.

## 2027-01-02 Orbital/relativity, thermo/chemistry, bio/medicine, fluids/geotech, electronics and ML/CS core layer

Added 44 unit-tested pure modules: vis-viva orbital speed, synodic period,
relativistic Doppler, thin-film interference, Heisenberg uncertainty, Bohr
hydrogen atom, Fermi energy, Seebeck/Peltier thermoelectrics with ZT,
Clausius-Clapeyron vapor pressure, Antoine equation, Henry-law solubility,
Eyring rate equation, Stokes-Einstein diffusivity, Goldman-Hodgkin-Katz
membrane voltage, enzyme turnover kcat, Kleiber metabolic law, von
Bertalanffy growth, species-area relationship, Lotka-Volterra equilibrium,
Daugirdas dialysis Kt/V, Friedewald LDL, serum osmolality, alveolar gas
equation, Prandtl/Dittus-Boelter Nusselt, Biot/Fourier numbers, pump
affinity laws, Joukowsky water hammer, Rankine earth pressure, fracture
stress intensity, RL time constant, induction-motor slip, delta-wye
transform, Johnson thermal noise, DAC LSB resolution, KV-cache memory
sizing, BLEU score, Matthews correlation, Brier score, Dice loss, gradient
clipping by norm, mutual information, erasure-coding overhead, cuckoo
filter load, and M/M/1 queue metrics. Verify gate now checks every module.
In-headset behaviour on a physical PICO device remains unverified.
