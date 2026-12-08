# Fonts

Fonts are self-hosted (faster, private, and allowed by the strict Content-Security-Policy).

1. Choose the two fonts for the site (heading + body) from `references/fonts-by-style.md`.
2. Download each as WOFF2: Google Fonts -> download family, or use google-webfonts-helper (gwfh.mranftl.com) and pick the "latin" subset. Variable fonts give one file for all weights.
3. Save them here with the names used in `css/fonts.css`, for example `Inter-Variable.woff2`, `Montserrat-Variable.woff2`, `PlayfairDisplay-Variable.woff2`. Lato is not a variable font: `Lato-Regular.woff2` and `Lato-Bold.woff2`.
4. In `css/fonts.css` delete the `@font-face` rules of fonts the site does not use.
5. Check the font files' licenses (all fonts listed in the skill are open source, SIL OFL or Apache).

If a file is missing the browser silently uses the fallback font (system sans or Georgia), so the page never breaks.
