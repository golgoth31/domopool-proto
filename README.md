# Domopool-proto

Proto file and generated artifacts for the [domopool project](https://github.com/golgoth31/domopool).

The source of truth is `domopool.proto` and `domopool.options`. The Go, C nanopb, JavaScript, and Rust files are generated and must not be edited by hand.

## Generate

CI verifies that the generated stubs are up to date and fails if they are stale or untracked. After changing `domopool.proto` or `domopool.options`, run `make generate` locally and commit the generated files.

To regenerate by hand, install [Buf](https://buf.build/docs/cli/installation/), [uv](https://docs.astral.sh/uv/), and a Rust toolchain, then:

```bash
make generate
```

`make generate` lints the schema, installs the pinned local plugins (`nanopb` 0.4.6 on Python 3.11, and `protobuf-codegen` 3.7.2), and runs `buf generate`.

Other targets:

```bash
make lint
make breaking
make check
```

Plugin versions live in `buf.gen.yaml`, `tools/requirements.txt`, and the Makefile.

## Dependencies

Renovate ignores the generated stubs. It still tracks the runtimes in `go.mod` and `rust/Cargo.toml`, and the generator pins in `buf.gen.yaml`, the Makefile, and `tools/requirements.txt`.

The Rust crate and `protobuf-codegen` stay on stable 3.x, the JavaScript plugin stays on 3.21.2, and nanopb stays on 0.4.6 so the committed stubs keep matching the firmware and CLI runtimes.

After a generator update, run `make generate` and commit the stubs. CI fails if the generated files are stale.

## Release

[Release Please](https://github.com/googleapis/release-please) opens a release pull request from Conventional Commits on `main`. Merge that pull request to create the next `vX.Y.Z` tag and GitHub Release.

Use commit messages such as `feat:`, `fix:`, or `feat!:`. The Go module version is the git tag.

Optional: add a `RELEASE_PLEASE_TOKEN` repository secret if Release Please pull requests and tags must trigger the other workflows. The default `GITHUB_TOKEN` can open the release pull request and create the tag, but GitHub will not start a new workflow run from those events.
