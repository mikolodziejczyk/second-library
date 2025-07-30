# 20 Preparing release-please.yaml

## Replace and adapt release-please.yaml

GitHub uses `.github\workflows\release-please.yml`
Initially, this is adapted for NPM.
The GitHub version of the script is in: `.github\examples\github-release-please.yml`
Replace the content of the original `.github\workflows\release-please.yml` with `.github\examples\github-release-please.yml`

### Additional permissions

There is `permissions:` block in release-please.yaml. Add `issues: write` so the block looks like:

```
permissions:
  contents: write
  packages: write
  pull-requests: write
  issues: write
```

This is a new requirement of GitHub.

### Token name

Replace the line:

```
NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

with

```
GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

So that the whole fragment looks like:

```
     name: Publish
        run: pnpm publish
        if: ${{ steps.release.outputs.releases_created }}
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

# 30 Preparing library - package.json

## Module name

The module name is `@organization/name`

So that in package.json write:

```
"name": "@softerapl/second-library",
```

## Repository

Update the repository:

```
"repository": {
"type": "git",
"url": "https://github.com/SofteraPl/second-library"
},
```

# 40 Preparing the library - `.npmrc`

Add `.npmrc` file with the following content:

```
//.npmrc
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```
