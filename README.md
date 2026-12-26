# Domopool-proto

Proto file and generated artifacts for the [domopool project](https://github.com/golgoth31/domopool).

The source of truth is `domopool.proto` and `domopool.options`. The Go, C nanopb, JavaScript, TypeScript, and Rust files are generated and must not be edited by hand.

## Generate

CI verifies that the generated stubs are up to date and fails if they are stale or untracked. After changing `domopool.proto` or `domopool.options`, run `make generate` locally and commit the generated files.

To regenerate by hand, install [Buf](https://buf.build/docs/cli/installation/), [uv](https://docs.astral.sh/uv/), and a Rust toolchain, then:

```bash
make generate
```

`make generate` lints the schema, installs the pinned local plugins (`nanopb` 0.4.9.3 on Python 3.11, and `protobuf-codegen` 3.7.2), and runs `buf generate`.

## Go module

The Go module path is `github.com/golgoth31/domopool-proto/v2`. Go requires that `/v2` suffix for major version 2 and later. After the next release, consumers import:

```bash
go get github.com/golgoth31/domopool-proto/v2@vX.Y.Z
```

```go
import domopool_proto "github.com/golgoth31/domopool-proto/v2"
```

The already published `v2.0.0`, `v2.1.0`, and `v2.2.0` tags stay invalid for Go modules. The first usable Go version is the release that contains this module path.

## JavaScript package

The generated CommonJS stub is packaged as `@golgoth31/domopool-proto`. A CLI can depend on a git tag without copying `js/domopool_pb.js`:

```bash
npm install github:golgoth31/domopool-proto#vX.Y.Z
```

Each GitHub Release also publishes the same package to GitHub Packages:

```
@golgoth31:registry=https://npm.pkg.github.com
```

```js
const domopool = require("@golgoth31/domopool-proto");
const config = domopool.Config.deserializeBinary(buffer);
```

TypeScript consumers use the official Protobuf-ES stub:

```ts
import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import { ConfigSchema } from "@golgoth31/domopool-proto/typescript";

const config = fromBinary(ConfigSchema, buffer);
const bytes = toBinary(ConfigSchema, create(ConfigSchema, { network: { ip: "192.168.100.100" } }));
```

Other targets:

```bash
make lint
make breaking
make check
```

Plugin versions live in `buf.gen.yaml`, `tools/requirements.txt`, and the Makefile.

## Dependencies

Renovate ignores the generated stubs. It still tracks the runtimes in `go.mod` and `rust/Cargo.toml`, and the generator pins in `buf.gen.yaml`, the Makefile, and `tools/requirements.txt`.

After a generator update, run `make generate` and commit the stubs. CI fails if the generated files are stale.

## Release

[Release Please](https://github.com/googleapis/release-please) opens a release pull request from Conventional Commits on `main`. Merge that pull request to create the next `vX.Y.Z` tag and GitHub Release.

Use commit messages such as `feat:`, `fix:`, or `feat!:`. The Go module version is the git tag.

Optional: add a `RELEASE_PLEASE_TOKEN` repository secret if Release Please pull requests and tags must trigger the other workflows. The default `GITHUB_TOKEN` can open the release pull request and create the tag, but GitHub will not start a new workflow run from those events.
