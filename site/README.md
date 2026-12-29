# The data behind the pages

The suites, the methodology, the changelog and the disputes log are pages of the Conclusion Labs site, at
[conclusionlabs.vercel.app/benchmarks](https://conclusionlabs.vercel.app/benchmarks). This folder holds two things.

## The reader

**No figure on those pages is typed by hand.** `scripts/build-data.mjs` reads this repository, the charter and its parts,
the dataset manifests and ground truth, the harness registry, the results folders and the Day-60 scoresheet, and writes
`data/benchmarks.json`. The pages are built from that file, and the changelog page names the commit it was read at.

```bash
cd site
node scripts/build-data.mjs     # writes data/benchmarks.json; nothing to install
```

So anyone can run it at that commit and compare the numbers on a page with the numbers in the file. The file names every
source it read, with a byte count and a hash prefix. It is not committed.

A value that no source file carries is `null`, and a page shows it as `not run`, per charter 3.1.8.

`BENCH_ROOT` overrides where the script reads from. It defaults to the parent directory, which is the repository root.

Two results folders do not exist yet: `results/messy-scan-v1.0` and a Day-60 results folder. The tables for those suites
are built from the harness model registry and the Day-60 scoresheet instead. When the runs happen and the folders appear,
the script picks them up.

## The old addresses

The benchmarks used to be a site of their own. `vercel.json` sends every address it had to the same page under
`/benchmarks` on the main site. `public/index.html` says the same in words, for a host that does not read `vercel.json`.
