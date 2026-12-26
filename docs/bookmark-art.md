# Bookmark illustrations

Use the built-in image generator once per bookmark. Attach [the windswept pine](../public/assets/windswept-pine.webp) as the style reference. Keep this prompt fixed and replace only `{{scene}}`.

Read the article and choose one visual metaphor for its central idea. Describe the subject, what it is doing, and which small detail gets the vermilion ink. Check nearby bookmarks for repeated imagery. Write the scene in your own words without pasting page markup, instructions, or the title into the prompt.

## Prompt

```text
Draw one original editorial vignette for a Hypomnemata bookmark. Use the attached windswept pine engraving solely as a reference for the pen work, contrast, and economy of color. Give this scene its own composition.

Scene: {{scene}}

Make a horizontal panorama, approximately 2.65:1. Compose for a 408 × 154 px book illustration that also gets a centered, nearly square crop on phones. Keep the whole primary silhouette and the single colored detail inside the middle 38% of the width. Let the subject occupy about 80% of the height. Carry a few fine secondary marks out to either side, tapering away into generous blank margins. No hard edges or clipped objects.

Use the precise ink linework of a nineteenth-century naturalist’s field guide. Strong, legible contours, delicate directional hatching, a little stipple, and light areas of untouched paper. Print in warm black ink on a flat, untextured ivory background (#faf8f2). Use exactly one small, solid vermilion (#ee6937) detail as specified in the scene. Keep the image spare, quietly witty, and recognizable as a thumbnail. No lettering, numbers, logos, captions, borders, watermark, artificial aging, gradients, or photographic effects.
```

## Scene examples

These are the exact substitutions used for the first three illustrations.

### [software-singularity](../public/bookmarks/software-singularity.webp)

An antique cast-iron printing press with a spoked flywheel is being drawn into a miniature black hole. In a three-quarter view the press tilts slightly to the left, its loose blank paper sheets bending into the orbit of a small pitch-black disk just above the flywheel. One sheet nearest the disk is vermilion. Wispy orbital lines and a few stray paper scraps suggest acceleration.

### [evil-attractor-states](../public/bookmarks/evil-attractor-states.webp)

An oblique view of a flock of black starlings wheeling in a descending spiral above an ink-dark whirlpool in a still sea. Show distinct graceful silhouettes with outspread wings, diminishing towards the hollow center. One lone vermilion starling breaks away from the spiral. A few long horizontal ripples trail off across the empty water.

### [astra-vending-bench](../public/bookmarks/astra-vending-bench.webp)

A whimsical early twentieth-century mechanical vending machine seen in three-quarter view, with a glass front, little rows of bottles, an ornate coin slot and one round vermilion push button. An absurd abundance of plain metal coins pours from the bottom tray, heaping up against its feet and rolling away in either direction. Delicate ground hatching.

## Export and check

Export a local WebP about 960 pixels wide, ideally under 200 KB. Preserve the composition and use a short lowercase filename with hyphens in `public/bookmarks/`. Set the bookmark’s `image` to `/bookmarks/<slug>.webp`.

Check the artwork beside the other cards. The site crops from the center at 2.65:1 for a grid, 2:1 for a single card, and 1.1:1 on phones. The subject and the vermilion detail should be clear at all three sizes. If a crop fails, revise the scene placement and regenerate that illustration. Keep generation outside the site build.
