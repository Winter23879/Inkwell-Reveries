# Get the App — film prompts

The three films could not be generated in this session because the connected video provider requires credits and the available balance is empty. The page uses interactive product scenes until finished clips are supplied. Installation is handled separately by the PWA manifest and browser install flow.

When the final clips are ready, export **portrait 9:16 MP4**, approximately 5–8 seconds each. Remove the audio track, keep the first and last frames compatible for looping, and place them at:

- `public/app-clips/reading-after-hours.mp4`
- `public/app-clips/paper-to-night.mp4`
- `public/app-clips/three-stories.mp4`

Then replace the three `null` values in `src/components/GetAppPage.jsx` → `CLIPS` with the matching public paths. The videos already use `autoplay`, `muted`, `loop`, `playsInline`, and lazy metadata loading. The CSS scenes remain a fallback if a clip fails.

## 1. Reading After Hours — 6 seconds

Portrait 9:16 seamless cinematic loop; photoreal, live-action editorial film. Angled overhead shot of a matte black smartphone on a dark walnut writing desk beside a ceramic cup of South Indian filter coffee and a capped antique brass fountain pen. A warm desk lamp pools amber light; subtle monsoon rain shadows drift over the background. The screen is a believable deep-charcoal novel chapter with restrained cream serif text lines and generous margins; no prominent readable words. The chapter scrolls upward only a few millimeters. Barely perceptible slow camera push-in, then return to the opening framing. Deep coffee `#14120f`, cream `#f4efe6`, antique brass `#c29b61`; tactile materials, realistic reflections, fine film grain. No overlaid captions, watermarks, neon, sparkles, floating UI, abrupt cuts, or garbled text.

## 2. Paper to Night Mode — 5 seconds

Portrait 9:16 seamless cinematic loop; photoreal studio shot. One matte black smartphone centered on textured warm cream book paper, photographed nearly overhead with generous negative space. Its uncluttered literary chapter layout uses elegant serif text lines with wide margins and no prominent readable words. The interface gently transitions from warm Paper mode (cream page, charcoal letters) to deep Night mode (coffee-charcoal page, ivory letters) while daylight becomes intimate evening lamplight. Slow continuous motion; a brief hold; subtly return to the opening lighting and mode. Palette `#f4efe6`, `#14120f`, `#c29b61`, muted slate shadow. No external text overlay, watermark, CGI, neon, abrupt cut, or invented words.

## 3. Three Stories on the Shelf — 6 seconds

Portrait 9:16 seamless cinematic loop; photoreal tactile editorial film. Close-up of a hand comfortably holding a matte black phone beside a rain-streaked window at blue hour. Warm lamplight inside; muted monsoon-blue outside; shallow depth of field and fine film grain. The screen shows a minimal library with three portrait hardcover-style covers in order: deep coffee brown for **Cold Filter Coffee**, muted clay for **Aathi**, soft slate blue for **Blueprints for Tomorrow**. Editorial cover art with minimal typography; if lettering cannot be rendered accurately, keep title areas blank rather than inventing garbled text. A thumb makes one small, slow swipe across the shelf and settles. Steady camera; return subtly to the starting shelf position for a natural loop. No external captions, watermark, neon, CGI cards, or fast cuts.

For exact story names, use the site's HTML or a real screen recording rather than trusting video generation to render typography.
