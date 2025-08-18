## second-library

A project for testing the procedure of creating and publishing a node module in GitHub NPM registry.
`./Prepare.md`- how to prepare the library for publishing
Publish procedure - see below.


## Main Scripts

Always prepending pnpm:

- `dev`: Bootstrap the Storybook preview with Hot Reload.
- `build`: Builds the static storybook project.
- `build:lib`: Builds the component library into the **dist** folder.
- `lint`: Applies linting based on the rules defined in **biome.json**.
- `format`: Formats files using the biome rules defined in **biome.json**.
- `test`: Runs testing using watch mode.
- `test:cov`: Runs testing displaying a coverage report.

## Blog Post

I created a post explaning how to set up this library and publish it to a package registry! You can read it [here](https://igna.hashnode.dev/vite-react-typescript-component-library-template-setup-explanation).

## Repository

The repository to which the node module is published will be:

`https://npm.pkg.github.com`

## Publish procedure


### Conventional commit

You can have one or more conventional commits that prepare a release.

```
feat: ThirdComponent added
fix: handle null input in utils
fix(api): correct status code
```

### release-please prepares a pull request

After each commit, release-please creates its own new commit like:
chore(main): release 1.3.0
in its own branch (the name is something like release-please--branches--main--components--second-library).

The release commit includes changes to:
package.json
CHANGELOG.md

Then release-please makes a pull request in GitHub, it is visible in "pull requests" tab.

### merging the pull request - release and package

You enter here and merge the pull requests into the main branch (just by clicking a button).

You get the suggested commit:

Commit message: Merge pull request #4 from SofteraPl/release-please--branches--main--components--second-library
Extended description: chore(main): release 1.3.1

Now the full release-please script is launched and you get an e-mail.

#### release

The CI script (release-please) publishes a release.

You see the release in the releases window, e.g.

https://github.com/SofteraPl/second-library/releases

#### package

At the same time a new package is published with the new version.

https://github.com/orgs/SofteraPl/packages?repo_name=second-library


### Refresh

You should refresh your main branch in VSC to get this release commit.

## Plans

- [x] add bootstrap support
- [x] auto exclude peer dependencies from the bundle
- [x] remove UMD support
- [ ] remove Biome, replace by ES Lint
