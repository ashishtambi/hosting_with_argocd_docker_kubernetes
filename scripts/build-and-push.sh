#!/usr/bin/env bash
set -euo pipefail

IMAGE_NAME="${IMAGE_NAME:-hunt5826/we-ho-st}"
TAG="${1:-$(date +%Y%m%d%H%M%S)}"

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is required but was not found in PATH."
  exit 1
fi

echo "Building ${IMAGE_NAME}:${TAG} and ${IMAGE_NAME}:latest"
docker build -t "${IMAGE_NAME}:${TAG}" -t "${IMAGE_NAME}:latest" .

echo "Pushing ${IMAGE_NAME}:${TAG}"
docker push "${IMAGE_NAME}:${TAG}"

echo "Pushing ${IMAGE_NAME}:latest"
docker push "${IMAGE_NAME}:latest"

echo "Done. Use image tag '${TAG}' in k8s overlays if you want immutable releases."
