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
