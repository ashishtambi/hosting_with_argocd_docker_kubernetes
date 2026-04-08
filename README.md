# We-ho-st Website

Production-ready Node.js web app with Docker, Kubernetes (Kustomize), and ArgoCD GitOps deployment.

## Architecture

1. Source code is built into Docker image `hunt5826/we-ho-st`.
2. Image is pushed to Docker Hub.
3. Kubernetes manifests are managed with Kustomize overlays (`dev` and `prod`).
4. ArgoCD watches this repository and syncs overlay manifests to the cluster.
5. App writes quote/contact form data to a persistent volume (`/app/data`).

Detailed architecture document: `docs/architecture.md`

## Project Structure

```text
.
├── .github/workflows/
│   └── docker-publish.yml
├── argocd/
│   ├── application-dev.yaml
│   └── application-prod.yaml
├── data/
│   ├── contacts/contacts.txt
│   ├── quotes/quotes.txt
│   └── siteData.js
├── k8s/
│   ├── base/
│   │   ├── deployment.yaml
│   │   ├── ingress.yaml
│   │   ├── kustomization.yaml
│   │   ├── pvc.yaml
│   │   └── service.yaml
│   └── overlays/
│       ├── dev/
│       │   ├── deployment-patch.yaml
│       │   ├── ingress-patch.yaml
│       │   ├── kustomization.yaml
│       │   └── namespace.yaml
│       └── prod/
│           ├── deployment-patch.yaml
│           ├── ingress-patch.yaml
│           ├── kustomization.yaml
│           └── namespace.yaml
├── public/
├── scripts/
│   ├── build-and-push.sh
│   └── set-image-tag.sh
├── views/
├── Dockerfile
├── docker-compose.yml
├── package.json
└── server.js
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Local Docker Run

```bash
docker compose up -d --build
```

## Build and Push to Docker Hub (`hunt5826`)

1. Login once:

```bash
docker login
```

2. Build and push image:

```bash
./scripts/build-and-push.sh 1.0.0
```

This pushes both:
- `hunt5826/we-ho-st:1.0.0`
- `hunt5826/we-ho-st:latest`

## Update Kubernetes Image Tag

Use immutable tags for production:

```bash
./scripts/set-image-tag.sh prod 1.0.0
```

Then commit and push your manifest change so ArgoCD can sync it.

## Deploy to Kubernetes Manually (Without ArgoCD)

```bash
kubectl apply -k k8s/overlays/dev
kubectl apply -k k8s/overlays/prod
```

## Deploy with ArgoCD (Recommended)

1. Install ArgoCD in your cluster.
2. Update repository URL in:
- `argocd/application-dev.yaml`
- `argocd/application-prod.yaml`

3. Apply ArgoCD applications:

```bash
kubectl apply -f argocd/application-dev.yaml
kubectl apply -f argocd/application-prod.yaml
```

ArgoCD will auto-sync and self-heal based on Git.

## GitHub Actions Auto Build/Push

Workflow file: `.github/workflows/docker-publish.yml`

It builds and pushes `hunt5826/we-ho-st` on:
- push to `main`
- git tag starting with `v`
- manual workflow run

Required GitHub Secret:
- `DOCKERHUB_TOKEN` (Docker Hub access token for `hunt5826`)

## Required Customization Before Production

1. Replace `repoURL` in ArgoCD app manifests.
2. Replace ingress hosts in:
- `k8s/overlays/dev/ingress-patch.yaml`
- `k8s/overlays/prod/ingress-patch.yaml`
3. Confirm your cluster has an ingress controller (`nginx`) and default storage class.

## Health Endpoint

App health check endpoint:

```text
GET /health
```

Used by Docker and Kubernetes probes.
