#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "Usage: $0 <dev|prod> <tag>"
  exit 1
fi

ENV_NAME="$1"
TAG="$2"
KUSTOMIZATION="k8s/overlays/${ENV_NAME}/kustomization.yaml"

if [[ ! -f "${KUSTOMIZATION}" ]]; then
  echo "Overlay '${ENV_NAME}' not found at ${KUSTOMIZATION}"
  exit 1
fi

sed -i "s/newTag: .*/newTag: ${TAG}/" "${KUSTOMIZATION}"
echo "Updated ${KUSTOMIZATION} to newTag: ${TAG}"
