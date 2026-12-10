# esvu

esvu is your one-stop shop for all implementations of ECMAScript.

## Installation

```
$ npm i -g esvu
```

esvu will attempt to respect `XDG_DATA_HOME`, and will fall back to the home
directory. You will need to add esvu's bin to your `PATH`, for example
`$XDG_DATA_HOME/.esvu/bin` or `/home/snek/.esvu/bin`.

You may override the path entirely by setting the `ESVU_PATH` environment
variable.

Some engines (GraalJS, XS, Boa) are resolved using the GitHub API, which has a
low rate limit for unauthenticated requests. If you hit the limit, set the
`GITHUB_TOKEN` environment variable to a [personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)
and esvu will use it to authenticate those requests. The token doesn't need any
scopes or permissions.

GitHub Actions automatically have a token you can pass along:

```yaml
- run: esvu install graaljs
  env:
    GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

## Usage

The first time you run `esvu`, it will ask you which engines you wish to
install. After the first run, running `esvu` will update the engines you
selected.

- `$ esvu` Update all installed engines, or select engines to install
- `$ esvu install <engine>` Install the engine `<engine>`
- `$ esvu uninstall <engine>` Uninstall `<engine>`
- `$ esvu update <engine>` Update `<engine>`. Like `install` but the engine must
  have been previously installed.

If you're using [eshost-cli][], you can run `eshost --configure-esvu` after
installing engines to make eshost automatically find the installed engines.

Some binaries may be exposed as batch/shell scripts to properly handling shared
library loading. Some binaries on 64-bit systems may be natively 32-bit.
