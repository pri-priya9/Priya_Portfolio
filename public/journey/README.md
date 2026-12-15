# Career Journey artwork

Generated with the built-in `image_gen` tool using Priya's supplied Journey screenshot as the style reference. Each illustration was generated separately with a transparent background; the original PNGs remain untouched outside this repository.

| Asset | File | Optimized bytes |
| --- | --- | ---: |
| Education: graduation cap and books | `education.6d433494d5.webp` | 35,332 |
| AICTUM: developer laptop | `development.59876f0e90.webp` | 32,434 |
| PrinceHub: professional briefcase | `management.83a1c87431.webp` | 33,004 |
| Fixo: miniature home | `operations.d18c923d22.webp` | 25,400 |
| Editraa: clapperboard and film reel | `editing.9fa8b8185e.webp` | 30,304 |
| Soft lavender/peach background cloud | `cloud.fa5bf66ae9.webp` | 24,634 |

The five milestone illustrations are capped at 480px. The cloud is 560 × 280px. All use WebP quality 88 with the alpha channel preserved; the total is 181,108 bytes. Next.js serves responsive optimized image sizes and loading placeholders.

Consumers: `src/content/journey-art.ts`, `src/components/sections/JourneyScene.tsx` and `src/components/journey/JourneyDecor.tsx`.

The exact final prompts are saved in [journey-art-source.json](../../scripts/journey-art-source.json).
