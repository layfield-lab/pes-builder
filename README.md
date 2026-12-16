![PES Builder · Layfield Lab](.github/cover.png)

[Download the offline editor](https://github.com/layfield-lab/pes-builder/raw/refs/heads/main/pes-builder.html) · [Plot your first profile](#plot-your-first-profile) · [Gaussian tools](#gaussian-tools) · [Layfield Lab](https://layfield-lab.github.io/)

**Compare reaction pathways, from a table of stationary points to a figure.** Paste energies from a spreadsheet or inspect a Gaussian output file locally. Choose the energy reference, switch units and export an editable SVG or a high-resolution PNG. The editor runs in your browser with no installation, account or server.

![Synthetic example showing two pathways with different first and second barriers](.github/example.png)

*In this invented example, path B reaches the first transition state at lower energy than path A, but its second transition state is higher. Both paths have the same overall free-energy change.*

## Plot your first profile

1. Download [pes-builder.html](pes-builder.html) using GitHub’s **Download raw file** control and open the saved file in your browser.
2. Try changing the first transition state in the example. Choose **Clear example** to enter your own title, stages and values. Paste one to four numeric columns with a header row.
3. Select the energy quantity and the **input** units of the table. Choose the reference and **display** units independently.
4. Save the figure as SVG for editing or PNG for slides. Keep your original table separately. Reloading the page restores the example.

```csv
Stage,Path A,Path B
Reactants,0,0
TS 1,44,28
Intermediate,12,6
TS 2,33,49
Products,-14,-14
```

### Read the diagram

Solid bars represent the supplied stationary points. Dashed segments show their order. Their slopes and horizontal spacing have no physical meaning. A computed intrinsic reaction coordinate (IRC) requires separate path calculations.

- **Each path’s first stage** subtracts each column’s starting energy. This compares changes relative to each starting state.
- **First path’s first stage** subtracts one value from every column. Use this for comparable absolute energies with a common reference and balanced species.
- For an activation energy, subtract the preceding minimum from the relevant transition state. Check the electronic structure method, basis, solvation, temperature and standard state before combining results.

## Gaussian tools

Expand **Read a Gaussian log locally** in the editor to inspect a completed single job. It reports the final SCF energy and any Gaussian thermal sums for G and H in Hartree. Copy the desired value into the table. Confirm that the SCF energy is appropriate for your method and check frequencies and connectivity separately.

The following Python utilities are optional. Run them in a separate working directory containing your own calculations.

| Tool | Purpose |
| --- | --- |
| [parse_gaussian.py](parse_gaussian.py) | Inspect geometry, frequencies, RRHO and quasi-RRHO estimates for a Gaussian log. |
| [analyze.py](analyze.py) | Summarize logs named `species-method-basis-solvent.log` in `summary.csv`. Requires pandas. |
| [parse_irc.py](PES_diagrams/parse_irc.py) | Print IRC point numbers, coordinates and SCF energies. Check convergence and branch direction before using them. |
| [bond_lengths.py](bond_lengths.py) | Specialized distance analysis for a single Al, Y or Bi center with methoxy and carbonyl groups. Review atom assignments before interpreting distances. |

## Data handling

All examples are synthetic. The editor uses local browser APIs and has no external dependencies. Exported figures include the title, labels and values you display. Check them before sharing.

Keep calculation folders outside this checkout. The repository ignores new files by default. Add explicit exceptions to `.gitignore` for new source files and inspect `git diff --cached` before committing. Ignore rules do not protect tracked files or forced additions.

Run `node --test tests/test_editor.js` to test the input readers. The browser editor itself does not require Node.js.

[MIT license](LICENSE)
