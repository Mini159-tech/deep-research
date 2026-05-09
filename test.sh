#!/bin/bash

OUTPUT_PATH=""

while [[ "$#" -gt 0 ]]; do
  case $1 in
    --output_path) OUTPUT_PATH="$2"; shift ;;
  esac
  shift
done

npx tsx --test src/**/*.test.ts > "$OUTPUT_PATH"