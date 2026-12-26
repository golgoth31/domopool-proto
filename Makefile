PYTHON ?= 3.11
UV ?= uv
BUF ?= buf
VENV := .venv
PROTOBUF_CODEGEN_VERSION := 3.7.2
GENERATED := domopool.pb.go src/domopool.pb.c src/domopool.pb.h js/domopool_pb.js ts/domopool_pb.ts rust/src/domopool.rs

export PATH := $(CURDIR)/$(VENV)/bin:$(HOME)/.cargo/bin:$(PATH)

.PHONY: all generate lint breaking tools check

all: generate

tools: $(VENV)/bin/protoc-gen-nanopb
	@command -v $(BUF) >/dev/null || { echo "buf is required: https://buf.build/docs/cli/installation/"; exit 1; }
	@command -v $(UV) >/dev/null || { echo "uv is required: https://docs.astral.sh/uv/"; exit 1; }
	@grep -q "\"protobuf-codegen $(PROTOBUF_CODEGEN_VERSION) " $(HOME)/.cargo/.crates.toml 2>/dev/null || cargo install protobuf-codegen --version $(PROTOBUF_CODEGEN_VERSION) --locked --force

$(VENV)/bin/protoc-gen-nanopb: tools/requirements.txt
	$(UV) venv --python $(PYTHON) $(VENV)
	$(UV) pip install --python $(VENV)/bin/python -r tools/requirements.txt

lint:
	$(BUF) lint

generate: lint tools
	$(BUF) generate

breaking:
	$(BUF) breaking --against '.git#branch=main'

check: generate
	git diff --exit-code -- $(GENERATED)
	test -z "$$(git ls-files --others --exclude-standard -- $(GENERATED) rust/src/mod.rs)"
	test ! -e rust/src/mod.rs
