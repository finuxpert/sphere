#!/usr/bin/env bash
# Read-only release classification. An unverified baseline or a change outside
# the narrow web-only allowlist always requires the existing full release.
sphere_dev_ui_only() {
  local root="$1" api="$2" web="$3" target="$4" revision
  for revision in "$api" "$web" "$target"; do
    [[ "$revision" =~ ^[0-9a-f]{40}$ ]] || return 1
    git -C "$root" cat-file -e "$revision^{commit}" || return 1
  done
  git -C "$root" merge-base --is-ancestor "$api" "$target" || return 1
  git -C "$root" merge-base --is-ancestor "$web" "$target" || return 1
  # Compare the *active API* revision, not merely the previous source checkout.
  # Check the web baseline too. Exclude only known static UI/docs/test paths.
  for revision in "$api" "$web"; do
    git -C "$root" diff --quiet "$revision" "$target" -- . \
      ':(exclude,glob)src/**' ':(exclude,glob)public/**' \
      ':(exclude,glob)docs/**' ':(exclude,glob)scripts/tests/**/*.test.mjs' || return 1
  done
}
