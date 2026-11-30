# ReMoDose

**Same drug, same dose. Not the same DNA.**

Website for ReMoDose, a pharmacogenomics start-up concept: a genetic passport for medicines. One saliva sample is sequenced once (DPYD, CYP2D6, CYP2C19, TPMT, HLA-B…), an AI model predicts the effect of rare variants, and the doctor gets a CPIC-based alert inside the prescribing software at the moment of prescription.

> Student start-up project for the M1 In Silico Drug Design English business pitch, Université Paris Cité. Not a medical device. For demonstration only.

## Pages

| Page | Content |
|---|---|
| `index.html` | Hero, key figures, Marie's case, how it works |
| `science.html` | Pharmacogenes, rare-variant AI pipeline, alert at prescription |
| `demo.html` | Interactive demo: choose a drug and a genotype, see the alert and dose |
| `business.html` | Market, go-to-market, business model, competition, €2M seed round, roadmap |
| `team.html` | Founders and contact |

## Structure

```
*.html               pages (static, no build step)
assets/style.css     all styles
assets/main.js       menu, scroll reveal
assets/mol.js        animated 3D structure in the home hero
assets/demo.js       demo logic (recommendations simplified from CPIC guidelines)
assets/data/         dpd-5fu.js: chains A/B + ligands of PDB 1H7X (waters removed), bundled so it also works offline
assets/vendor/       3Dmol.js 2.5.5 (BSD-3-Clause), self-hosted so the hero works without a CDN
assets/favicon.svg   icon
.nojekyll            serve files as-is on GitHub Pages
```

No framework and no build step. Fonts (Newsreader, IBM Plex Sans, IBM Plex Mono) load from Google Fonts.

## Run locally

Double-click `index.html`. Everything, including the 3D structure, works offline.

## Deploy on GitHub Pages

1. Push the repository to GitHub.
2. **Settings → Pages → Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site is published at `https://<username>.github.io/<repo>/`.

## Sources

- ANSM; French National Assembly, written question no. 9862 (5-FU toxicity, DPD screening mandatory since April 2019)
- Mordor Intelligence, Pharmacogenomics Market (2025: $10.27B; 8.6% annual growth through 2031)
- CPIC guidelines, https://cpicpgx.org
- Structure: PDB 1H7X, pig dihydropyrimidine dehydrogenase (C671A) with NADPH and 5-fluorouracil. Dobritzsch D. et al., EMBO J. 2001;20:650–660. doi:10.1093/emboj/20.4.650
- 3D rendering: 3Dmol.js (Rego & Koes, Bioinformatics 2015)

## Team

- **Rémi Hocquet Martin**, Co-founder · Science and AI
- **Mohammed Fouad**, Co-founder · Business and clinical partnerships

## License

See [LICENSE](LICENSE).
