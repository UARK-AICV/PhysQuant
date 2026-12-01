# PhysQuant

Project website for **PhysQuant: A Study of Quantitative Physical Understanding, Control, and Planning in Vision-Language-Action Models**.

**Authors:** Phu Loc Nguyen, Hao Vo, Ngo Xuan Cuong, Duy Minh Ho Nguyen, Anh Nguyen, Khoa Vo, and Ngan Le.

The website is a dependency-free HTML/CSS/JavaScript site in `site/`. It includes the research overview, a nine-family task explorer with three observation views, collection pipeline, an eleven-policy benchmark table, custom grounding-ablation charts, key findings, and a copyable project citation.

## Preview locally

From this directory:

```sh
python3 -m http.server 8000 --directory site
```

Open http://localhost:8000. No build or package installation is required.

## Deploy to GitHub Pages

1. Commit and push the website files to `main` in `UARK-AICV/PhysQuant`.
2. In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
3. Run **Deploy project website to GitHub Pages** from the Actions tab if the initial push ran before Pages was enabled. Future changes to `site/` deploy automatically.

Expected URL after successful deployment: **https://uark-aicv.github.io/PhysQuant/**. This is the intended deployment address, not a claim that the site is already live.

The deployment uploads **only `site/`**, never the repository root or private manuscript files. Relative asset paths support the `/PhysQuant/` project path and local previews.

## Source archive and Git hygiene

- `*.zip` ignores the original manuscript archive.
- `.local/` contains ignored extracted source and temporary previews.
- `/CVPR_2027___PhysQuant/`, `/figs/`, `/sec/`, and root LaTeX/BibTeX/style files are ignored as safeguards for conventional extraction locations.
- `site/assets/` contains intentionally tracked, optimized WebP derivatives needed by the public website; original source figures and manuscript files remain ignored.
- Do not extract the archive into the repository root: its template `README.md` would overwrite this file. Use `.local/source/`.

To verify the ignore rules:

```sh
git check-ignore CVPR_2027___PhysQuant.zip .local/source/main.tex .local/source/figs/pipeline.pdf
git status --short --untracked-files=all
```

## Content maintenance

- `site/index.html`: author order, affiliations, research summary, reported results, and project citation.
- `site/app.js`: task descriptions, representative instructions, and observation selection.
- `site/styles.css`: responsive layout and styling.
- `site/assets/`: optimized website images derived from the supplied manuscript.

All scientific numbers and task descriptions come from the supplied manuscript. The user-provided author list overrides the manuscript's template author placeholders. The seven VLA results use 50 held-out evaluation episodes per task; the separate direct-policy LLM result uses 10 rollouts per task. Example instructions in the task explorer describe a family and are not exact annotations for the displayed frame.

No conference acceptance, publication date, or release availability is asserted. Public paper and dataset links were not present in the supplied content, so their availability is stated explicitly. Update these and the project citation when release details are known.

## Results presentation

The main table keeps task families in rows, grouped into Spatial Understanding, Spatial Control, and Long-Horizon Planning, with eleven models in columns. MolmoAct2, Cosmos Policy, PiRL, and LaWAM are included alongside the original seven policies. Best values are highlighted per task, including ties; overall averages retain the manuscript precision. The separate direct-policy LLM evaluation is qualified by its different rollout count.

The results section focuses on the main comparison, the four-strategy grounding ablation for π₀.₅ and MolmoAct2, and a short scene-diversity finding. The grounding charts are native HTML/CSS, independently designed for this site, with all 24 source values displayed and a shared 0–30% scale. The distinct 100-demonstration / 100-held-out-episode protocol is stated beside the charts. Attention, layer-probing, tolerance, partial-completion, and failure-analysis sections are omitted to keep the page focused.

Original manuscript files remain ignored. Results charts do not depend on rasterized paper figures; the overview and collection illustrations remain unchanged.
