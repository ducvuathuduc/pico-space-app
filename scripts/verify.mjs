// Post-build static verification (no browser / no headset needed).
// Checks: module structure, the WebXR features this app actually claims
// (wherever they now live), catalogue validity + JSON sync, perf budget,
// Unity scaffold honesty labels, and the built output. Exits non-zero on
// any failure. It does NOT claim in-headset or Unity verification.
import { readFileSync, existsSync } from 'node:fs';
import { CATALOGUE } from '../src/core/catalogueData.js';
import { validateCatalogue, catalogueToJSON } from '../src/core/catalogue.js';
import { estimateScene, PERF_BUDGET } from '../src/core/perfBudget.js';

const fail = (msg) => {
  console.error(`VERIFY FAIL: ${msg}`);
  process.exit(1);
};
const read = (rel) => {
  const url = new URL(rel, import.meta.url);
  if (!existsSync(url)) fail(`missing file: ${rel}`);
  return readFileSync(url, 'utf8');
};

// 1. Module structure (monolith split).
const modules = [
  '../src/main.js',
  '../src/quality.js',
  '../src/core/catalogueData.js',
  '../src/core/catalogue.js',
  '../src/core/stateMachine.js',
  '../src/core/search.js',
  '../src/core/layout.js',
  '../src/core/perfBudget.js',
  '../src/core/tour.js',
  '../src/core/favourites.js',
  '../src/core/history.js',
  '../src/core/filter.js',
  '../src/core/sort.js',
  '../src/core/color.js',
  '../src/core/settings.js',
  '../src/core/keyboard.js',
  '../src/core/gesture.js',
  '../src/core/animation.js',
  '../src/core/recommend.js',
  '../src/core/i18n.js',
  '../src/core/deepLink.js',
  '../src/core/stats.js',
  '../src/core/easing.js',
  '../src/core/proximity.js',
  '../src/core/pagination.js',
  '../src/core/visitQueue.js',
  '../src/core/ratings.js',
  '../src/core/annotations.js',
  '../src/core/sessionTimer.js',
  '../src/core/compass.js',
  '../src/core/collision.js',
  '../src/core/waypoints.js',
  '../src/core/readability.js',
  '../src/core/haptics.js',
  '../src/core/audioCues.js',
  '../src/core/lightingPresets.js',
  '../src/core/grouping.js',
  '../src/core/achievements.js',
  '../src/core/seededRandom.js',
  '../src/core/throttle.js',
  '../src/core/undoStack.js',
  '../src/core/shareText.js',
  '../src/core/fpsMonitor.js',
  '../src/core/dwell.js',
  '../src/core/contrast.js',
  '../src/core/telemetryBatch.js',
  '../src/core/comfortVignette.js',
  '../src/core/teleportArc.js',
  '../src/core/lodSelect.js',
  '../src/core/minimap.js',
  '../src/core/breadcrumbTrail.js',
  '../src/core/heatmapGrid.js',
  '../src/core/bookmarkSlots.js',
  '../src/core/countdown.js',
  '../src/core/progressRing.js',
  '../src/core/fontScaleSteps.js',
  '../src/core/guardianBoundary.js',
  '../src/core/pinchDetect.js',
  '../src/core/batteryLevel.js',
  '../src/core/networkGrade.js',
  '../src/core/lruCache.js',
  '../src/core/retryBackoff.js',
  '../src/core/tokenBucket.js',
  '../src/core/eventBus.js',
  '../src/core/csvExport.js',
  '../src/core/markdownTable.js',
  '../src/core/slugify.js',
  '../src/core/textWrap.js',
  '../src/core/relativeTime.js',
  '../src/core/angleMath.js',
  '../src/core/vecMath.js',
  '../src/core/springDamper.js',
  '../src/core/spatialHash.js',
  '../src/core/occlusionFade.js',
  '../src/core/labelPlacement.js',
  '../src/core/sessionSummary.js',
  '../src/core/playlist.js',
  '../src/core/colorVision.js',
  '../src/core/comfortScore.js',
  '../src/core/assetPriority.js',
  '../src/core/preloadQueue.js',
  '../src/core/versionedStore.js',
  '../src/core/pluralize.js',
  '../src/core/fovMath.js',
  '../src/core/particleBudget.js',
  '../src/core/gazeRay.js',
  '../src/core/handPoseSmoothing.js',
  '../src/core/controllerDrift.js',
  '../src/core/frameBudget.js',
  '../src/core/textureBudget.js',
  '../src/core/spatialAudio.js',
  '../src/core/subtitleTiming.js',
  '../src/core/voiceCommands.js',
  '../src/core/swipeGesture.js',
  '../src/core/headJitter.js',
  '../src/core/playAreaFit.js',
  '../src/core/locomotionRamp.js',
  '../src/core/snapTurnSteps.js',
  '../src/core/qrPayload.js',
  '../src/core/syncConflict.js',
  '../src/core/visitorProfiles.js',
  '../src/core/ageGate.js',
  '../src/core/localeFallback.js',
  '../src/core/ttsQueue.js',
  '../src/core/fixationDetect.js',
  '../src/core/foveatedTiers.js',
  '../src/core/passthroughBlend.js',
  '../src/core/anchorFade.js',
  '../src/core/depthSort.js',
  '../src/core/shadowQuality.js',
  '../src/core/probeRefresh.js',
  '../src/core/lightProbeBlend.js',
  '../src/core/materialVariant.js',
  '../src/core/blendWeights.js',
  '../src/core/ikReach.js',
  '../src/core/fixedStep.js',
  '../src/core/collisionLayers.js',
  '../src/core/splinePath.js',
  '../src/core/queueWait.js',
  '../src/core/ticketPricing.js',
  '../src/core/openingHours.js',
  '../src/core/occupancyStatus.js',
  '../src/core/audioGuideProgress.js',
  '../src/core/a11yAudit.js',
  '../src/core/safeMode.js',
  '../src/core/crashRedact.js',
  '../src/core/featureFlags.js',
  '../src/core/npsScore.js',
  '../src/core/seatedMode.js',
  '../src/core/hapticEnvelope.js',
  '../src/core/thermalThrottle.js',
  '../src/core/interaction.js',
  '../src/core/anchorQuality.js',
  '../src/core/armReach.js',
  '../src/core/audioFalloff.js',
  '../src/core/aspectFit.js',
  '../src/core/badgeProgress.js',
  '../src/core/billboardYaw.js',
  '../src/core/boundaryWarning.js',
  '../src/core/breakReminder.js',
  '../src/core/captionLines.js',
  '../src/core/controllerBattery.js',
  '../src/core/crowdDensity.js',
  '../src/core/cubemapFace.js',
  '../src/core/deadzone.js',
  '../src/core/drawCallBudget.js',
  '../src/core/exhibitDwell.js',
  '../src/core/eyeBufferScale.js',
  '../src/core/floorSnap.js',
  '../src/core/framePacing.js',
  '../src/core/frustumCull.js',
  '../src/core/giftWrap.js',
  '../src/core/grabDistance.js',
  '../src/core/gridPathfind.js',
  '../src/core/hapticPattern.js',
  '../src/core/heightCalibration.js',
  '../src/core/instancingGain.js',
  '../src/core/ipdClamp.js',
  '../src/core/kelvinToRgb.js',
  '../src/core/laserPointer.js',
  '../src/core/lineOfSight.js',
  '../src/core/loyaltyPoints.js',
  '../src/core/memberDiscount.js',
  '../src/core/menuDistance.js',
  '../src/core/meshDecimation.js',
  '../src/core/mipBias.js',
  '../src/core/occlusionQuery.js',
  '../src/core/oneEuroFilter.js',
  '../src/core/panelCurve.js',
  '../src/core/panoramaHotspot.js',
  '../src/core/photoMode.js',
  '../src/core/portalFade.js',
  '../src/core/posePredict.js',
  '../src/core/quizScore.js',
  '../src/core/radialMenu.js',
  '../src/core/raySphere.js',
  '../src/core/reprojection.js',
  '../src/core/returnWindow.js',
  '../src/core/scavengerHunt.js',
  '../src/core/shadowCascade.js',
  '../src/core/shippingZones.js',
  '../src/core/streakDays.js',
  '../src/core/subtitleSpeed.js',
  '../src/core/textAngularSize.js',
  '../src/core/ticketSlots.js',
  '../src/core/tourPacing.js',
  '../src/core/trackingLoss.js',
  '../src/core/turnRate.js',
  '../src/core/twoHandTransform.js',
  '../src/core/vignetteCurve.js',
  '../src/core/waypointEta.js',
  '../src/core/rayPlane.js',
  '../src/core/aabbOverlap.js',
  '../src/core/cubicBezier.js',
  '../src/core/quaternionAngle.js',
  '../src/core/fingerCurl.js',
  '../src/core/throwVelocity.js',
  '../src/core/snapGrid.js',
  '../src/core/wallPlacement.js',
  '../src/core/exhibitSpacing.js',
  '../src/core/tourCheckpoint.js',
  '../src/core/audioDucking.js',
  '../src/core/fogVisibility.js',
  '../src/core/sunPosition.js',
  '../src/core/shadowBias.js',
  '../src/core/anisotropySelect.js',
  '../src/core/pointInPolygon.js',
  '../src/core/blinkTransition.js',
  '../src/core/smoothTurn.js',
  '../src/core/saccadeDetect.js',
  '../src/core/batteryDrain.js',
  '../src/core/jitterBuffer.js',
  '../src/core/avatarDeadReckoning.js',
  '../src/core/voiceActivity.js',
  '../src/core/strokeSimplify.js',
  '../src/core/fuzzySearch.js',
  '../src/core/leaderboardRank.js',
  '../src/core/dailyChallenge.js',
  '../src/core/cartTotals.js',
  '../src/core/priceFormat.js',
  '../src/core/rayCylinder.js',
  '../src/core/pointSegmentDistance.js',
  '../src/core/polygonCentroid.js',
  '../src/core/barycentricTriangle.js',
  '../src/core/circleOverlap.js',
  '../src/core/capsuleDistance.js',
  '../src/core/rectShelfPack.js',
  '../src/core/poissonDisk.js',
  '../src/core/voronoiNearest.js',
  '../src/core/stereoDisparity.js',
  '../src/core/medianFilter.js',
  '../src/core/kalman1d.js',
  '../src/core/pidController.js',
  '../src/core/ringBuffer.js',
  '../src/core/hysteresisGate.js',
  '../src/core/stepDetection.js',
  '../src/core/triggerCurve.js',
  '../src/core/thumbstickDirection.js',
  '../src/core/priorityQueue.js',
  '../src/core/unionFind.js',
  '../src/core/dijkstraGraph.js',
  '../src/core/topologicalSort.js',
  '../src/core/invertedIndex.js',
  '../src/core/trigramSimilarity.js',
  '../src/core/bloomFilter.js',
  '../src/core/shuffleBag.js',
  '../src/core/weightedPick.js',
  '../src/core/wilsonScore.js',
  '../src/core/eloRating.js',
  '../src/core/linearRegression.js',
  '../src/core/histogramBins.js',
  '../src/core/outlierMad.js',
  '../src/core/funnelConversion.js',
  '../src/core/exponentialDecayScore.js',
  '../src/core/routeTwoOpt.js',
  '../src/core/toneMapping.js',
  '../src/core/fresnelSpecular.js',
  '../src/core/gradientStops.js',
  '../src/core/audioPanLaw.js',
  '../src/core/reverbRt60.js',
  '../src/core/intervalMerge.js',
  '../src/core/inventoryHold.js',
  '../src/core/pointsExpiry.js',
  '../src/core/focusOrder.js',
  '../src/core/co2Ventilation.js',
  '../src/scene/environment.js',
  '../src/scene/exhibits.js',
  '../src/scene/lighting.js',
  '../src/scene/textures.js',
  '../src/ui/hud.js',
  '../src/ui/infoPanel.js',
  '../docs/ARCHITECTURE.md',
  '../catalogue/exhibits.json',
  '../unity/README.md',
];
const sources = Object.fromEntries(modules.map((m) => [m, read(m)]));

// 2. WebXR features, checked across the modules that own them.
const allSrc = Object.values(sources).join('\n');
for (const s of [
  'navigator.xr', 'immersive-vr', 'renderer.xr.enabled', 'local-floor',
  'VRButton', 'getController', 'selectstart', 'squeezestart',
  'setAnimationLoop', 'snapTurn', 'createQualityGovernor',
  'createSelectionMachine', 'createInfoPanel', 'searchExhibits',
  'createTour', 'parseFavourites', 'parseDeepLink', 'createSnapTrigger', 'setReducedMotion',
]) {
  if (!allSrc.includes(s)) fail(`source is missing claimed feature: ${s}`);
}
// No fake PICO SDK import anywhere in the web source.
if (/PicoSDK|PXR_|@picoxr|com\.pico\.spatial/.test(allSrc.replace(/spatialSdk/g, ''))) {
  // catalogue mapping names are data, not imports; anything beyond that fails.
  const webSrc = modules.filter((m) => m.endsWith('.js')).map((m) => sources[m]).join('\n');
  if (/from\s+['"][^'"]*pico/i.test(webSrc) || /import[^;]*PXR_/.test(webSrc)) {
    fail('web source appears to import a PICO SDK — that claim would be fake on this host');
  }
}

// 3. Catalogue validity + generated JSON sync (web + Unity copies).
const { ok, errors } = validateCatalogue(CATALOGUE);
if (!ok) fail(`catalogue invalid: ${errors.join('; ')}`);
const expectedJson = catalogueToJSON();
if (sources['../catalogue/exhibits.json'] !== expectedJson) {
  fail('catalogue/exhibits.json is stale — run `npm run export:catalogue`');
}
if (read('../unity/Assets/PicoSpace/Resources/exhibits.json') !== expectedJson) {
  fail('unity exhibits.json is stale — run `npm run export:catalogue`');
}

// 4. Perf budget gate.
const est = estimateScene(CATALOGUE);
if (!est.withinBudget) {
  fail(`perf budget blown: ${est.drawCalls} draw calls (<=${PERF_BUDGET.maxDrawCalls}), ` +
    `${est.triangles} tris (<=${PERF_BUDGET.maxTriangles})`);
}

// 5. Unity scaffold: scripts present + honesty label on the folder.
for (const cs of [
  'ExhibitCatalogue.cs', 'GalleryLayout.cs', 'GallerySelection.cs',
  'ExhibitInteractable.cs', 'ExhibitSpawner.cs', 'InfoPanel.cs',
  'AdaptiveQualityGovernor.cs', 'PlayerRig.cs', 'GalleryTour.cs', 'FavouritesStore.cs',
]) {
  const src = read(`../unity/Assets/PicoSpace/Scripts/${cs}`);
  if (!src.includes('NOT compiled')) fail(`unity script ${cs} lost its scaffold honesty label`);
  if (/PXR_|using Pico/.test(src)) fail(`unity script ${cs} references PICO SDK types it cannot verify`);
}
if (!sources['../unity/README.md'].includes('SCAFFOLD ONLY')) {
  fail('unity/README.md lost its SCAFFOLD ONLY status label');
}
if (!sources['../docs/ARCHITECTURE.md'].includes('mermaid')) {
  fail('docs/ARCHITECTURE.md is missing the architecture diagram');
}

// 6. Built output.
const dist = read('../dist/index.html');
if (!dist.includes('PicoSpace Gallery')) fail('dist/index.html is missing the app title');
if (!existsSync(new URL('../dist/assets', import.meta.url))) fail('dist/assets is missing');

console.log(
  `VERIFY OK: ${modules.length} modules/docs present, WebXR features wired, ` +
  `catalogue valid + JSON in sync, perf estimate ${est.drawCalls} draw calls / ` +
  `${est.triangles} triangles (budget ${PERF_BUDGET.maxDrawCalls}/${PERF_BUDGET.maxTriangles}), ` +
  `Unity scaffold labelled, dist/ built.`,
);
