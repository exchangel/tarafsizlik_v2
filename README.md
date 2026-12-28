![tarafsızlık](docs/cover.png)

# tarafsızlık

The same day looks very different depending on which Turkish newspaper you open. This site collects
headlines from 36 news sites, puts the ones about the same event together, and shows how much the
opposition, the independent and the pro-government press covered it.

**[Open the site](https://exchangel.github.io/tarafsizlik_v2/)** · Turkish and English

| | |
| --- | --- |
| **What it is for** | Compare how opposition, independent and pro-government papers cover the same event |
| **Made with** | Python, Gemini API, plain HTML, CSS and JavaScript, GitHub Actions |
| **How it works** | Three times a day a job reads the feeds of 36 news sites. A language model says which headlines are about the same event. The site then takes the share of papers in each group that covered it and compares the shares. All of it is a static page and one JSON file with the last 30 days |
| **Hardest part** | Counting fairly. The groups have different sizes, so counting articles would favour the biggest one. Five articles from one paper count once, and a mixed group of headlines never counts as a blind spot |
| **Tests** | Node tests for the counting (shares, blind spots, empty groups) and pytest for the feeds: wrong time zones, dates in the future, bad links. The site is only published when they pass |
| **Status** | Live, updated three times a day |

## What it shows

- **The bar**: which side covered a story, and how much.
- **Kör noktalar** (blind spots): stories one side barely touched.
- **Headlines side by side** for every event, with a link to share.

## What a blind spot is

A story is a blind spot for a side if at least 3 papers covered it, that side has 10% or less, and
the other two together more than 20%. Only what is in the RSS feeds is counted, so a blind spot does
not prove that a side ignored the story.

## Which paper is in which group

[`data/sources.json`](data/sources.json) has every paper with its group, a short reason and links to
the evidence. If you think one is wrong, open an issue with a source.

## Where things are

The grouping and the short summaries come from the model and are sometimes wrong. The articles are
in `data/articles.json`, there is no database.

| Folder      | What is in it                              |
| ----------- | ------------------------------------------ |
| `pipeline/` | Python: fetch, group, build, check feeds   |
| `data/`     | the papers and the articles                |
| `site/`     | the page, plain HTML, CSS and JavaScript   |
| `tests/`    | tests for the counting and the pipeline    |

## Run it

```bash
pip install -r requirements.txt pytest
python -m pipeline.build_site
python -m http.server -d _site 8000

python -m pytest
node --test tests/*.test.mjs
```

To collect new articles yourself you need a [Gemini API key](https://aistudio.google.com/apikey):

```bash
python -m pipeline.fetch_news
GEMINI_API_KEY=... python -m pipeline.cluster_news
```

For your own copy, fork it, add the secret `GEMINI_API_KEY`, set Pages to **GitHub Actions** and run
the *Update news* workflow once.

## License

MIT, see `LICENSE`. Headlines and pictures belong to their publishers.
