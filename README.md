# PhysQuant

Project website for **PhysQuant: A Study of Quantitative Physical Understanding, Control, and Planning in Vision-Language-Action Models**.

**Authors:** Phu Loc Nguyen, Hao Vo, Cuong Ngo, Duy Minh Ho Nguyen, Anh Nguyen, Khoa Vo, and Ngan Le.

The website is a dependency-free HTML/CSS/JavaScript site in `site/`. It includes the research overview, a nine-family task explorer with three observation views, a large task-video gallery, visible data collection pipeline, an eleven-policy benchmark table, custom grounding-ablation charts, a dedicated data-diversity experiment, key findings, and a copyable project citation.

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

Pages artifacts are named with the workflow run ID and attempt number. Upload and deployment use the same name, preventing artifacts retained from earlier attempts from colliding on a rerun. The workflow uses Node.js 24-compatible actions. After upload, it waits for the exact artifact ID and name to appear in the run-artifacts API before deploying (up to 12 checks, five seconds apart). This handles the observed delay between successful upload and artifact visibility; `actions: read` permits this check. A missing or ambiguous artifact fails explicitly instead of deploying another artifact. After changing the workflow, push the commit or start a fresh manual run on `main`; rerunning an old failed run uses its original workflow revision.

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
- `site/app.js`: task descriptions, observation selection, optional feature videos, and gallery playback/error handling.
- `site/media.js`: rollout and 3D-geometry video source configuration.
- `site/styles.css`: responsive layout and styling.
- `site/assets/`: optimized manuscript images, institution logos, and accelerated task videos with poster frames.

All scientific numbers and task descriptions come from the supplied manuscript. The user-provided author list overrides the manuscript's template author placeholders. The eleven-policy comparison uses 50 held-out evaluation episodes per task; the separate direct-policy LLM result uses 10 rollouts per task. Example instructions in the task explorer describe a family and are not exact annotations for the displayed frame.

The header provides Preprint, Code, and Data buttons, in that order. The dataset links to the owner-provided [PhysQuant Hugging Face dataset](https://huggingface.co/datasets/phulocnguyen/PhysQuant). The [PhysQuant preprint](https://arxiv.org/abs/2612.11964) and BibTeX reference use arXiv:2612.11964 (2026, cs.RO). No conference acceptance is asserted.

## Author affiliations and institution logos

The author header uses the supplied affiliations: Arkansas/AICV (1), Stuttgart (2), DFKI (3), IMPRS-IS (4), Liverpool (5), and Tennessee, Knoxville (6). Duy Minh Ho Nguyen is affiliated with 2, 3, and 4; Khoa Vo with 6, as confirmed by the project owner. The citation uses **Cuong Ngo**.

The responsive institution strip retains the six-logo research-header pattern from the RoboWorM reference. Artwork is served locally from `site/assets/affiliations/`, with descriptive alternative text and links to the institutions. Logos retain their original proportions and colors; the Arkansas university logo represents the AICV affiliation.

| Asset | Official source |
| --- | --- |
| `arkansas.png` | [University of Arkansas brand downloads](https://brand.uark.edu/graphic-identity/downloads.php), horizontal PNG |
| `stuttgart.png` | [University of Stuttgart corporate design](https://www.beschaeftigte.uni-stuttgart.de/uni-services/kommunikation-und-marketing/corporate-design/logo-und-schrift/), English transparent PNG |
| `dfki.svg` | [DFKI logo downloads](https://www.dfki.de/en/web/news-media/press/logos-nutzungsrichtlinien), four-line wordmark SVG from the official ZIP, retrieved through the institution's `www-live.dfki.de` host |
| `imprs.png` | [IMPRS-IS logos](https://imprs.is.mpg.de/logos), official PNG |
| `liverpool.svg` | [University of Liverpool homepage](https://www.liverpool.ac.uk/), inline header SVG extracted with its original navy fill (`#212b58`) from the site's stylesheet |
| `tennessee.jpg` | [University of Tennessee brand standards](https://brand.utk.edu/logos/), left-aligned RGB logo with original clear space |

These marks identify author affiliations. They remain the respective institutions' trademarks; institution-specific artwork and usage guidance apply. Downloaded source archives and temporary research files stay in ignored `.local/`; only the six selected public logo assets are included in the site.

## Results presentation

The main table keeps task families in rows, grouped into Spatial Understanding, Spatial Control, and Long-Horizon Planning, with eleven models in columns. MolmoAct2, Cosmos Policy, PiRL, and LaWAM are included alongside the original seven policies. Best values are highlighted per task, including ties; overall averages retain the manuscript precision. The separate direct-policy LLM evaluation is qualified by its different rollout count.

The results section focuses on the main comparison, the four-strategy grounding ablation for π₀.₅ and MolmoAct2, and a dedicated scene-diversity experiment comparing GR00T, π₀.₅, GAM, and SpatialVLA at fixed, moderate, and full randomization. The grounding charts are native HTML/CSS, independently designed for this site, with all 24 source values displayed and a shared 0–30% scale. The distinct 100-demonstration / 100-held-out-episode protocol is stated beside the charts. Attention, layer-probing, tolerance, partial-completion, and failure-analysis sections are omitted to keep the page focused.

### Data collection pipeline

The full collection figure is visible by default and links to its full-size public WebP export. Three numbered stages explain task/asset construction, controlled randomization, and automated cuRobo execution with numerical success verification. The output panel states the recorded modalities, HDF5/LeRobot formats, and distinct simulation (120 Hz), control (30 Hz), and recording (10 Hz) rates. The source is `sec/3_benchmark.tex`, with annotation/storage details corroborated by `sec/X_suppl.tex` in the ignored manuscript extraction.

### Data-diversity experiment

The dedicated `#diversity` section describes Fixed (α=0), Moderate (α=0.5), and Full (α=1) randomization, including camera, lighting, object-pose, and robot-state ranges. This is a scene-randomization study, not a training-dataset-size experiment. The supplied diagnostic subsection does not specify a separate episode count or training budget for this ablation; the site does not assign it the grounding study's protocol.

Three independently designed HTML/CSS grouped-bar charts compare four policies across the three capabilities. Every chart uses the same 0–35% success-rate scale; each bar has a textual setting label and numeric value so color is not the sole encoding. The manuscript supplies curves in `figs/diversity_vertical.pdf`, without a numeric source table. Values were reconstructed from the PDF's vector paths against its axis grid lines and rounded to one decimal place. They are **approximate**, as stated beside the charts. The 32% fixed-scene GR00T finding is independently stated in `sec/4_experiments.tex`. Replace reconstructed values with raw experiment logs if those become available; do not use these estimates to revise the main benchmark table.

Original manuscript files remain ignored. Results charts do not depend on rasterized paper figures; the overview and collection illustrations remain unchanged.

## Design and media handoff

The current visual direction combines the user-selected [PhyDEX](https://uark-aicv.github.io/PhyDEX/) and [RoboGaze](https://robogaze-eval.github.io/) references: a consistently light palette with actual PhysQuant task illustrations, a large copper-accented project name, editorial serif section headings, clean sans-serif body text, and spacious white research sections. A pale sage section presents 3D observations. The navigation, hero, media cards, and table header all use light surfaces, with dark text and copper or green accents. The top section navigation replaces the earlier desktop sidebar and tracks the active section.

The author and institution band follows the hero, with all six original logos. The abstract and complete benchmark illustration lead into the task gallery, 3D observations, full collection pipeline, main table, grounding study, and diversity experiment. Green shades identify grounding strategies; copper shades identify randomization levels. All result values, protocols, author mappings, and table organization are retained. The three illustrative hero examples are not evaluation rollouts or synchronized views of an episode.

The main table remains task-family rows and model columns. Figures, datasets, and animations from the reference sites are not reused. Inter and STIX Two Text are served locally with their existing OFL licenses. RoboWorM informed the earlier iteration; the latest references guide the current layout.

Responsive layouts cover wide desktops, tablets, and phones. The navigation scrolls horizontally on small screens; chart panels stack, and the benchmark table keeps its labeled horizontal scrolling region. Hover effects respect reduced-motion preferences. No loader, artificial progress animation, or invented video playback is added.

### Task demonstration videos

`#task-demonstrations`, immediately below the task-family explorer, displays nine supplied clips in a **3×3 desktop grid at the standard 1240 px content width**, ordered as Spatial Understanding, Spatial Control, and Long-Horizon Planning. It switches to two columns at 1000 px and one column at 560 px. Each video has the exact task instruction transcribed from its opening frame beneath it. Each clip includes robot motion, point clouds, and scene graphs; fullscreen makes the annotations easier to inspect.

The three Spatial Understanding clips are encoded at **2× speed**; the other six are encoded at **3× speed**. These speed changes are baked into the files, so browser playback stays at its normal 1× setting. Per the project owner’s preference, the public gallery does not display speed badges or a speed announcement; this encoding information is kept here for maintenance. The exports retain **3840×2160**, use H.264/yuv420p at 30 fps, and have MP4 fast-start metadata. The silent source videos contain no audio tracks. Posters are taken from the actual converted clips.

| Task | Encoded speed | Duration |
| --- | --- | --- |
| Object Understanding | 2× | 5.10 s |
| Relational Understanding | 2× | 5.37 s |
| Quantitative Constraint Grounding | 2× | 5.27 s |
| Spatial Transformation | 3× | 10.43 s |
| Target Placement | 3× | 8.20 s |
| Constrained Motion | 3× | 10.70 s |
| Sequencing and Allocation Planning | 3× | 34.17 s |
| Constructive Planning | 3× | 16.60 s |
| Feedback-Driven Planning | 3× | 17.00 s |

Original recordings in `site/assets/01_*.mp4` through `09_*.mp4` are preserved locally and ignored by Git. The deployable accelerated copies are in `site/assets/videos/tasks/`; actual-frame JPEG posters are in `site/assets/videos/posters/`. Commit these two directories along with the HTML/CSS/JS changes. The gallery uses native controls, loads video data only when requested, and pauses other gallery players when a new clip starts. Failed videos retain a preview and a direct-file link. The clips are labeled as task demonstrations without assigning an unprovided policy identity or evaluation score.

To regenerate a clip, use the appropriate factor in `setpts` (2 or 3), keeping the original source separate from the output:

```sh
ffmpeg -i INPUT.mp4 -map 0:v:0 -vf 'setpts=(PTS-STARTPTS)/2,fps=30' -an -c:v libx264 -preset fast -crf 22 -pix_fmt yuv420p -movflags +faststart OUTPUT-2x.mp4
```

### Optional feature videos

The nine task videos are separate from the five optional feature slots in `site/media.js`. Those feature areas currently retain their labeled illustrations. Set a slot's `src` to a relative MP4/WebM path or a direct hosted video URL to activate its native player, and update the poster/instruction to match. Regular YouTube or Google Drive share pages are not direct video URLs. Keep `src` empty until a matching clip is available. Videos have playback controls and do not autoplay; a failed video restores its still image.

| Slot | Most useful footage | Suggested length |
| --- | --- | --- |
| `overview` | A short overview connecting the benchmark, task rollouts, and 3D annotations | 20–30 seconds |
| `understanding` | Successful selection based on an explicit measurement; show the instruction and selected object | 8–15 seconds |
| `control` | A measured translation or rotation; show the requested and achieved displacement/angle | 8–15 seconds |
| `planning` | A complete ordering, construction, or feedback-dependent sequence; keep the final structure visible | 15–30 seconds |
| `geometry` | Synchronized RGB, point-cloud, and scene-graph views of the same episode, with readable dimensions and relations | 15–25 seconds |

For the three capability slots, prefer clips corresponding to the displayed examples (10 cm rod selection, 90° L-block rotation, and an 18 cm tower). If you provide different tasks, update each card's instruction and poster to match the clip. The current illustrative frames are not represented as a synchronized episode.

**Most useful optional addition:** a matched side-by-side comparison of a policy with and without scene-graph grounding. A comparison should identify the policy and settings and use the same task and initial scene when possible. Label successful expert demonstrations separately from model evaluations; do not imply that a curated success clip represents the overall success rate.

Preferred delivery: H.264 MP4, 1080p, 24–30 fps, 16:9 where possible. Preserve the complete action, state any speed-up, keep metric labels readable on mobile, and leave a short view of the final result. Audio is optional; provide an English `.vtt` caption file if spoken narration carries information. Aim for 5–15 MB per short web clip. Larger source recordings can stay outside Git, with compressed website exports under `site/assets/videos/` or on a direct media host.

For each clip, include: filename/link, task family, exact instruction, policy or expert controller, success/failure, playback speed, and whether RGB/point-cloud/scene-graph streams are synchronized. The preprint and dataset links are configured. Author homepage links can be added when supplied.

Example configuration:

```js
understanding: {
  src: 'assets/videos/understanding.mp4',
  type: 'video/mp4',
  poster: 'assets/measurement.webp',
  label: 'Spatial Understanding rollout',
  captions: ''
}
```

Validation covers HTML, CSS syntax, all twelve task/view combinations, citation copy, chart scales, benchmark values, local assets, all nine accelerated-video durations and full decodes, codec/resolution checks, fast-start metadata, gallery playback, and failed-video fallbacks. Visual browser review could not run: the browser connector was unavailable, and native Chrome access timed out. Desktop and mobile rendering still need that final review.
