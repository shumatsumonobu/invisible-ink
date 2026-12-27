---
paths:
  - "site/**"
  - "source/og.html"
---

# Look

Rules for the look of the page and the share image. The page is a poster: flat colour, cut-out people, giant type.

## Colour

- Four colours: violet `#5626e2`, yellow `#ffe100`, white, black
- The ground is flat violet. Nothing is drawn on it: no bubbles, no texture, no gradient
- No gray text. Secondary text is white at a smaller size

## Type

| Use | Typeface |
|---|---|
| Large Latin words (INK) | Anton |
| Labels, numbers, English sub-lines | Barlow Condensed (numbers at weight 300) |
| Japanese | Noto Sans JP |
| Opening tapes only | M PLUS 1p 900 |

- Large Japanese headlines lean right and are condensed: `skewX(-8deg) scaleX(.82)`
- In one line, only the single most important word is large. The rest is small and light (classes `.s14` to `.s18`). You must be able to give the reason for the chosen word in one sentence
- Weight 900 is for large headlines and the one chosen word in a line. Pressable words and labels are 500
- No rounded typefaces, no brush typefaces, no outline-plus-shadow lettering

## Motion

- Something moves only when the meaning asks for it and you can give the reason in one sentence
- Nothing keeps moving while the reader reads. The page is a poster
- What moves today: the opening tapes (one per beat at 190 BPM, 0.316 s), the colour flood from the mouth of the can with a white ring and a spray (once), the commercial, the yellow line that follows reading
- The page moves the same way on every device. It does not read `prefers-reduced-motion`
- Do not make the page behave differently by device or by a device setting (reduced motion, data saver, touch) unless the user asks for it. Layout may follow the size and shape of the screen

## Controls

- Every pressable thing is at least 48 px in both directions
- Pressable words are underlined. Pressed state dims to 60% opacity
- No boxed buttons, no filled badges

## Share image

- Looks like a real ad: the photo fills the right half and bleeds off the edges, INK fills the left, the can stands in front
- No tapes and no "fictional" wording
- Spray is kept off the face
