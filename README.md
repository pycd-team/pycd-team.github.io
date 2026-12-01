# pyCD website

English-language Hugo site for the pyCD project. Use Hugo **0.170.1** and the pinned Congo **v2.14.0** submodule.

```sh
git submodule update --init --recursive
hugo --minify
hugo server --bind 127.0.0.1 --port 1313
```

## Release plan

1. Verify the production build, search index, navigation, and nine model notes locally. Confirm project repository, documentation and PyPI package before adding public links or installation examples.
2. Set **Settings → Pages → Source** to **GitHub Actions** in `pycd-team/pycd-team.github.io`. Commit the site and theme gitlink together and push to `main` with an authorized account. Check the build and deploy jobs and smoke-test `https://pycd-team.github.io/`.
3. With the DNS owner, verify `pycd.io` in the GitHub organization, check current DNS usage, and follow the [GitHub Pages custom-domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Set the domain in Pages, rerun the workflow, then check HTTPS and redirects. The build uses the Pages URL; no `CNAME` file is required.
4. Confirm paper metadata and model identifiers, then add verified dataset statistics, reproducible benchmark results, and release links as they become available. Do not publish copied abstracts or figures without checking permissions.

## Add a model diagram

Place an original or licensed PNG next to the model's `index.md`, named after its folder (for example, `content/news/rcd/rcd.png`). Hugo replaces the method diagram placeholder automatically. For new model notes, set `thumbnail` in the front matter to the same filename so the image also appears in Recent and News. The method diagram shortcode still accepts `feature.png` as a fallback. Add the figure credit in the article when needed.

The header GitHub link currently points to this website repository. Change the GitHub menu URL in `hugo.toml` once the toolkit repository is ready to link publicly.
