# Image prompts

Use these in ChatGPT or Gemini to make better versions of the artwork. Save each result under the file name shown, in `assets/art/`, and it replaces the current picture.

## Rules that apply to every picture

- **No text in the picture.** The site adds all names and dates itself.
- **Keep the same style.** Add this to every prompt: *"Hand-painted Indian miniature illustration, rich fine detail, deep maroon and antique gold palette."*
- **Cut-outs need a see-through background.** In ChatGPT, ask for a "transparent background PNG". Gemini cannot do that, so ask for a "solid flat pure green (#00FF00) background, no shadow" and send me the file to cut out.
- **Ask for the largest size offered.** Bigger pictures stay sharp on large screens.

## Pictures that work as they are

These three only need the right shape. Convert to WebP if you can; PNG or JPG also work if you tell me the new name.

| File | Shape | Prompt |
|---|---|---|
| `palace-tall.webp` (phones) | Tall, 9:16 | A majestic white-marble Rajasthani lake palace at dusk with domes, chhatris and arched balconies glowing with warm lamp light, broad steps leading down to a calm lake. The palace sits in the middle of the frame, its reflection fills the bottom third, and open sky fills the top third, graded deep maroon-rose at the top to golden orange at the horizon with soft clouds. No people, no boats, no text. |
| `palace-wide.webp` (laptops) | Wide, 16:9 | The same palace as a wide panorama. The palace sits on the right half of the frame; the left half is open sky and distant hills, left empty for text. No people, no boats, no text. |
| `arch.webp` (invitation card and function cards) | Portrait, 3:4 | Wedding invitation card artwork: a carved Rajasthani archway with a scalloped arch on two carved pillars, painted in terracotta, rose and antique gold, a marigold garland and a small bell hanging under the arch, two peacocks at the bottom corners. The whole centre inside the arch is plain cream parchment left blank for text. Fills the frame edge to edge with a thin gold border. No text. |
| `paper.webp` (background of the opening) | Square, 1:1 | Warm ivory handmade paper with very faint tone-on-tone block-printed paisley motifs scattered sparsely, barely visible. Very light, low contrast, even. No text, no border, no objects. |

## Cut-outs

These need a transparent background (or green, for me to remove).

| File | Shape | Prompt |
|---|---|---|
| `couple-back.webp` | Portrait, 3:4 | An Indian bride and groom seen from behind, standing side by side holding hands, full body from head to feet. The bride on the left wears a deep red and gold embroidered lehenga with a long sheer red veil over her head; the groom on the right wears an ivory and gold sherwani, a red safa turban with a white plume and a maroon stole. Faces not visible. No ground, no shadow. |
| `garland.webp` | Wide, 2:1 | A festive Indian wedding toran hanging across the top of the frame in three deep swags: thick strings of orange and yellow marigolds, white jasmine and red roses with green mango leaves, small golden bells and tassels hanging down. Straight-on, symmetrical, spanning the full width. (If you use a coloured background here, ask for blue, not green, because of the leaves.) |
| `curtain.webp` | Portrait, 3:4 | A single heavy royal stage curtain for the left side of a scene: deep red-maroon velvet with small gold embroidered motifs, tied back towards the left edge with a gold tasselled cord, with a top swag valance edged by a wide gold scalloped border and hanging gold tassels. It hangs from the top-left corner and fills the left side and the top of the frame; the right side and lower right are empty. (The site mirrors it for the right side.) |
| `seal.webp` | Square, 1:1 | A round wax seal medallion, straight-on top view: deep maroon wax with a softly scalloped edge, an ornate raised antique-gold ring of lotus petals and tiny beads, and a smooth plain polished gold disc in the centre left completely empty. No letters, no symbols. |

## Two pictures I must fit by hand

The animation depends on exact positions in these two, so send them to me rather than dropping them in.

| File | Shape | Prompt | What I adjust |
|---|---|---|---|
| `envelope.webp` | Wide, 3:2 | Flat straight-on front view of a closed luxury Indian wedding envelope, a landscape rectangle that almost fills the frame. Deep maroon velvet. A wide ornate antique-gold embroidered border of paisleys and flowers runs around all four edges. A large pointed triangular flap comes down from the full width of the top edge, its two straight slanted edges trimmed with the same gold border, the tip ending just below the centre. Gold paisley ornaments in the two bottom corners. No seal, no text, no ribbon. Perfectly symmetrical, no perspective, no shadow. | The line where the flap is cut so it can swing open. |
| `jharokha.webp` | Portrait, 3:4 | An ornate Rajasthani jharokha (palace balcony window frame), straight-on, perfectly symmetrical: a ribbed onion dome on top with a small domed turret either side, carved pillars, a scalloped arch opening and a carved base ledge with small hanging ornaments. Deep maroon, rose pink and antique gold with white and orange inlaid flowers. The large arched opening in the middle is completely empty. | The position of the opening the palace shows through. Ask for the opening to be transparent too, or the same green as the background. |

## Your own pictures

`assets/img/` holds the four pictures you gave me (Ganesha, bride, groom, couple). To change one, save the new picture under the same name.

## Bride and groom that look like you (big-head cartoon caricature)

Upload two things with every prompt:

1. **Style picture:** the current cartoon groom from the site (`assets/img/groom.webp`). This is what makes the result come out in that style.
2. **Face photos:** 2 or 3 clear, well-lit photos of the real person.

If the result comes out realistic again, reply: "This is a photo. Redo it as a flat 2D cartoon caricature drawing with a big head and a tiny body, exactly like the style picture."
If the face is wrong, reply: "Keep the cartoon style, but redraw the face to match my photos: same face shape, eyes, nose, smile, beard and skin tone."

**Groom** (`assets/img/groom.webp`, portrait 3:4)

> Draw a 2D digital cartoon caricature in exactly the same art style as the first picture (the style reference): a hand-drawn illustration with clean outlines and soft cel shading, a very big head on a small, short body (the head is about one third of the total height), big expressive eyes and a wide friendly smile. This is NOT a photograph and NOT a realistic 3D render. The person is the man in my other photos: redraw his face as a caricature that is clearly recognisable as him, with his face shape, eyes, eyebrows, nose, smile, beard, hairline and skin tone. He is an Indian groom wearing a cream and gold embroidered sherwani with a stole over one shoulder, a cream safa turban with a jewelled kalgi and white feather, layered pearl necklaces, a brooch and a red tilak on his forehead. Full body from turban to shoes, standing, facing the viewer, centred, with space above the turban. Background: a soft cream and gold wedding hall with pink and white flower arrangements on gold stands, glowing lanterns with candles, tiny sparkles and a glossy reflective floor. Portrait 3:4. No text, no frame, no border.

**Bride** (`assets/img/bride.webp`, portrait 3:4)

> Draw a 2D digital cartoon caricature in exactly the same art style as the first picture (the style reference): a hand-drawn illustration with clean outlines and soft cel shading, a very big head on a small, short body (the head is about one third of the total height), big expressive eyes and a wide friendly smile. This is NOT a photograph and NOT a realistic 3D render. The person is the woman in my other photos: redraw her face as a caricature that is clearly recognisable as her, with her face shape, eyes, eyebrows, nose, smile and skin tone. She is an Indian bride wearing a deep pink-red and gold embroidered lehenga with a dupatta over her head, a maang tikka, nath, necklace, bangles and mehndi on her hands. Full body from head to feet, standing, facing the viewer, centred, with space above her head. Background: the same soft cream and gold wedding hall with pink and white flower arrangements on gold stands, glowing lanterns with candles, tiny sparkles and a glossy reflective floor. Portrait 3:4. No text, no frame, no border.

**Couple together** (`assets/img/couple.webp`, landscape 4:3)

> Draw a 2D digital cartoon caricature in exactly the same art style as the first picture (the style reference): clean outlines, soft cel shading, very big heads on small, short bodies, big expressive eyes and wide friendly smiles. NOT a photograph and NOT a realistic 3D render. The two people are the man and the woman in my other photos: redraw both faces as caricatures that are clearly recognisable, keeping each person's face shape, eyes, nose, smile and skin tone (and his beard). He wears a cream and gold sherwani with a safa turban and pearl necklaces; she wears a deep pink-red and gold lehenga with a dupatta over her head and bridal jewellery. Full body, standing side by side holding hands, facing the viewer, centred with space on both sides. Background: the same soft cream and gold wedding hall with flower arrangements, lanterns, sparkles and a glossy floor. Landscape 4:3. No text, no frame, no border.
