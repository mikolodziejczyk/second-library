## second-library

A project for testing the procedure of creating and publishing a node module in GitHub NPM registry.
`./Prepare.md`- how to prepare the library for publishing
Publish procedure - see below.

## Main Scripts

Always prepending pnpm:

- `dev`: Bootstrap the Storybook preview with Hot Reload.
- `build`: Builds the static storybook project.
- `build:lib`: Builds the component library into the **dist** folder.
- `lint`: Applies linting based on the rules defined in **.eslintrc.json**, which include rules from RCA.
- `format`: Formats files using the biome rules defined in **.prettierrc.json**.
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

## Environment preparation

On a new machine, you need to set you GITHUB_TOKEN

```
[Environment]::SetEnvironmentVariable('GITHUB_TOKEN','ghp_your_token','User')
```

And then restart Visual Studio Code and all terminals inside (they save their variables).

## Husky

[Install and uninstall Husky](./husky.md)


## Plans

- [x] add bootstrap support
- [x] auto exclude peer dependencies from the bundle
- [x] remove UMD support
- [x] remove Biome, replace by ES Lint
  - [x] /.vscode - remove BIOME from files
- [x] Storybook - unmeet old deps
- [x] lint-stagged
- [x] reasonable ESLint rules, like no vars, test behaviour in editor and in commands
- [x] format all files, format:check should pass
- [x] ESLint 
- [x] test whether a module is published correctly.
- [x] test husky - install husky, test lint-stagged
- [ ] organize the component folder, we need to have a clear samples
  - [ ] organize it like the new my-componten-one
  - [ ] write a proper story, with arguments
  - [ ] how to reexport the default export
- [x] analise how to prevent publishing to GitHub npm registry (when we don't want the module to be published)
- [ ] prepare setup guide as a part of a monorepo
- [ ] "storybook build" - test ways of publishing locally
- [ ] play UI tests

## Notes

### Removing workflows when published to monorepo

Just remove all:
`.github\workflows\release-please.yml`

### run lint-staged manually

`pnpm dlx lint-staged`
