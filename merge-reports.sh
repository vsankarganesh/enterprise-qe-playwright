#!/bin/bash
set -e

MERGE_DIR=$(mktemp -d docker-output/merged-XXXXXX)

cp docker-output/shard-1/*.zip "$MERGE_DIR/"
cp docker-output/shard-2/*.zip "$MERGE_DIR/"

npx playwright merge-reports --reporter=html "$MERGE_DIR"