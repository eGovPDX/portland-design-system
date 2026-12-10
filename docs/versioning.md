# Managing versions and releases

This document outlines our process for creating new releases using a combination
of `pnpm` commands and GitHub. We typically keep all packages on the exact same
version, although the design tokens are at the moment, one version ahead.

## `pnpm version`

We use the `version` command of `pnpm` throughout this document so a few
features are worth discussing to understand how to use the command.

All `pnpm` commands can use a `--filter` option to limit their scope. To learn
more, run `pnpm help version` and look for the lines discussing `--filter` to
understand all the ways to use that option.

The version command takes either a specific version, or an increment like
`major` or `preminor` for instance. Those increments will also be listed with
`pnpm help version`.

Most of the time, we are probably going to use a combination of `major`,
`minor`, and `patch`. But there may be times when we want to use prerelease
versions. There is a special `--preid` option where we can move prerelease
versions through a version process where we designate stages like `alpha`,
`beta` and `rc`. To use that option just add the indicator to the option like
`--preid beta`.

## Create a release branch

We file release branches under a `release/` prefix. The name of the release is
based on the root `package.json` version number, not the highest version of any
single package. No matter what versions are in the underlying packages, we
maintain this root version incrementally. So we create a new release branch
based on the next version of that package.

The first step will be to increment the root `package.json` version by running
`pnpm version --no-git-tag-version [increment]` where `[increment]` should be
the appropriate increment based on the changes made in this release 
(e.g. `major`, `minor`, `patch`). You can verify which increment you should choose
with the team, and this should be decided ahead of time before starting this
process.

After you have incremented the root `package.json`, decide which packages and/or
sites need a new version, or update them all. We typically increment all
packages, but there may be cases where only one package gets a patch or other
fix. To increment all packages run the following command from the root
directory:

```bash
pnpm --filter="./packages/*" version --no-git-tag-version [increment]
```

You can do the same process with `./sites/*` as the filter if the site needs to be updated too.

Once all the versions have been updated, and the new branch is created, stage
all `package.json` files with

```bash
git add **/package.json
```

Finally, commit the change with our standard message

```bash
git commit -m "chore: bump versions for release"
```

## Manage the pull request

Push your new branch:

```bash
git push -u origin release/[version]
```

Replace `[version]` with the new version number from the root `package.json`, e.g. `1.0.1-alpha.8` or `2.0.0`.

On GitHub create a new pull request for the branch to kick off action checks.
Name the pull request the incremental version that is part of your branch name.
If anything fails, the fixes should be made in the release branch until all
actions pass.

Once all actions are clear, merge the pull request. This will kick off other
actions, that should be monitored for failure. If those fail, make further
changes to the same branch and create a new pull request with a name indicating
the issue you are trying to fix.

## Create a new GitHub release

Once everything has been successfully merged to `main` you are ready to create a
new release on GitHub. This will publish new package versions, and publish the
site to GitHub Pages.

From the
[main page of the GitHub repository](https://github.com/eGovPDX/portland-design-system)
while logged in to GitHub, head to the
[releases page](https://github.com/eGovPDX/portland-design-system/releases).
Click the
["Draft a new release"](https://github.com/eGovPDX/portland-design-system/releases/new)
button and do the following:

- Click the "Select tag" dropdown and type in the new root incremental version
  you have been working with. Since there is no tag already existing, you will
  click the "Create new tag" button.
- For the tag name, use the new version number from the root `package.json`,
  e.g. `1.0.1-alpha.8` or `2.0.0`, without any prefix. Click the "Create" button.
- Fill the "Release title" field with the incremental root version.
- Click the "Generate release notes" button to create a new release note.
- Select the "Pre-release" radio option for label if this is meant to be a
  prerelease version like `alpha`, `beta`, etc. or leave it as "Latest" if that
  is not the case.
- Click the "Publish release" button.

Once the release is published, other actions execute to do the publication. Any
failures of the actions will be sent as notices to your email.
