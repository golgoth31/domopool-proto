#!/usr/bin/env bash
set -euo pipefail

version="${1:-0.0.0}"
repo_root="$(git rev-parse --show-toplevel)"
workdir="$(mktemp -d)"
trap 'rm -rf "$workdir"' EXIT

cp -R "$repo_root/rust" "$workdir/rust"
VERSION="$version" perl -pi -e 's/__tag_ref__/$ENV{VERSION}/g' "$workdir/rust/Cargo.toml"
if [[ -f "$workdir/rust/Cargo.lock" ]]; then
  VERSION="$version" perl -0pi -e 's/(name = "domopool-proto"\nversion = ")[^"]+/$1$ENV{VERSION}/' "$workdir/rust/Cargo.lock"
fi

export CARGO_TARGET_DIR="$workdir/target"
cargo test --manifest-path "$workdir/rust/Cargo.toml"
cargo build --manifest-path "$workdir/rust/Cargo.toml"
