# archiver
[![Pages deployment](https://github.com/idinist/archiver/actions/workflows/docs.yml/badge.svg)](https://github.com/idinist/archiver/actions/workflows/docs.yml)
[![CodeQL](https://github.com/idinist/archiver/actions/workflows/github-code-scanning/codeql/badge.svg)](https://github.com/idinist/archiver/actions/workflows/github-code-scanning/codeql)

An archival site for the Halls of Solaris archives, built with [Zensical](https://github.com/zensical/zensical) and Tabulator.

## View the stable build
The site is hosted with GitHub Pages publicly: view at https://idinist.github.io/archiver.

## Use the development build
Clone the repo:
```git clone https://github.com/open-hall/open-hall.github.io.git```

Minify / copy the relevant scripts and stylesheets:
```
cp override_src/scripts/*
cp override_src/stylesheets/*
```

Use [Zensical](https://github.com/zensical/zensical) with `uv` to serve the local build on port 8000:
```uvx zensical serve```
