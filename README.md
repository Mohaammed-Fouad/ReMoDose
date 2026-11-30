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
assets/main.js       menu, scroll reveal, DNA helix animation
assets/demo.js       demo logic (recommendations simplified from CPIC guidelines)
assets/favicon.svg   icon
.nojekyll            serve files as-is on GitHub Pages
```

No framework, no dependencies. Fonts (Space Grotesk, Inter, JetBrains Mono) load from Google Fonts.

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deploy on GitHub Pages

1. Push the repository to GitHub.
2. **Settings → Pages → Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site is published at `https://<username>.github.io/<repo>/`.

## Sources

- ANSM; French National Assembly, written question no. 9862 (5-FU toxicity, DPD screening mandatory since April 2019)
- Mordor Intelligence, Pharmacogenomics Market (2025: $10.27B; 8.6% annual growth through 2031)
- CPIC guidelines, https://cpicpgx.org

## Team

- **Rémi Hocquet Martin**, Co-founder · Science and AI, remi.hocquet-martin@etu.u-paris.fr
- **Mohammed Fouad**, Co-founder · Business and clinical partnerships, fouad.mohammed@etu.u-paris.fr

## License

See [LICENSE](LICENSE).
