# Conception — sécurité et fiabilité CI/CD

## Objectif

Sécuriser les workflows GitHub Actions et vérifier que les bindings Go, JavaScript et Rust sont exploitables avant toute release.

## Périmètre

- `.github/workflows/proto.yml`
- `.github/workflows/release-please.yml`
- `Makefile`
- `scripts/rust-check.sh`
- `go.sum`

## Hors périmètre

- Migration de `protobuf` Rust vers une version 3.x.
- Correction des options nanopb.
- Modification de `domopool.proto` ou des fichiers générés.
- Optimisations de performance embarquée.

## Décisions

1. Le workflow Proto est en lecture seule : aucun PAT Release Please, aucun credential persisté et aucun auto-commit des stubs.
2. Les actions sont épinglées par SHA complet avec leur tag en commentaire. Les versions suivantes sont fixées : uv `0.14.0`, Buf `1.76.0`, Rust `1.99.1`, Node `24`, Go depuis `go.mod`.
3. Les checksums Buf et uv correspondent aux artefacts Linux x86_64 utilisés par `ubuntu-latest`.
4. Le breaking check utilise le SHA exact de la PR base avec `clone_url#format=git,commit=...`.
5. Les checks Rust copient la crate dans un répertoire temporaire et y remplacent `__tag_ref__`, sans changer la sémantique de release.
6. Release Please conserve les permissions d’écriture uniquement dans son job de release et s’exécute sériellement.

## Critères d’acceptation

- Les deux workflows sont du YAML valide.
- Aucun token n’est persisté par `actions/checkout`.
- Le workflow Proto n’a pas de permission d’écriture et ne pousse aucun commit.
- Les stubs non régénérés font échouer `make check`.
- Go, JavaScript et Rust sont testés avant la release.
- Le breaking check utilise un commit immuable.
- Les releases sont sérialisées et le job Rust n’hérite pas de permissions d’écriture.
