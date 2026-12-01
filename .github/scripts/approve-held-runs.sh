#!/usr/bin/env bash
# Approves the workflow runs that GitHub holds on a pull request opened with GITHUB_TOKEN.
#
# Such a pull request does start its pull_request workflows, but while github-actions[bot] counts
# as a first-time contributor under the repository's approval policy, GitHub holds those runs
# until someone approves them, and only they report the checks that main and dev require.
# Usage: approve-held-runs.sh <branch>
set -euo pipefail

branch=$1
sha=$(gh pr view "$branch" --repo "$GITHUB_REPOSITORY" --json headRefOid --jq .headRefOid)
runs() { gh api "repos/$GITHUB_REPOSITORY/actions/runs?head_sha=$sha&event=pull_request" --jq "$1"; }

# The runs appear a few seconds after the pull request is opened or updated, not all at once.
for _ in $(seq 24); do
  [ "$(runs .total_count)" -gt 0 ] && break
  sleep 5
done
sleep 10

held=$(runs '.workflow_runs[] | select(.conclusion == "action_required") | .id')
[ -n "$held" ] || { echo "No runs held for $branch."; exit 0; }
for id in $held; do
  if gh api -X POST "repos/$GITHUB_REPOSITORY/actions/runs/$id/approve" > /dev/null; then
    echo "Approved run $id."
  else
    echo "::warning::Could not approve run $id. Approve it in the Actions tab."
  fi
done
