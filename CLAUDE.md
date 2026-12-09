@AGENTS.md

## Project skills

UI/UX skills live in `.claude/skills/` (from nextlevelbuilder/ui-ux-pro-max-skill, MIT):
`ui-ux-pro-max`, `design-system`, `ui-styling`, `brand`, `design`, `banner-design`, `slides`.

The skill scripts need Python 3.10+. System `python3` here is 3.9, so run them with:

```
/opt/homebrew/bin/python3.12 .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain <domain>
```

`hallmark` (from nutlope/hallmark, MIT) is also in `.claude/skills/`. Its linter needs Node only;
`--render` uses the `puppeteer` devDependency. Lint against the dev server or a build:

```
node .claude/skills/hallmark/scripts/sloplint.mjs dist/index.html --render
```
