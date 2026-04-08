# We-ho-st Deployment Architecture

## System Diagram

```text
Developer -> Git Push -> GitHub Actions -> Docker Hub (hunt5826/we-ho-st:<tag>)
                                  |
                                  v
                           Git Manifests Updated
                                  |
                                  v
                            ArgoCD Application
                                  |
                                  v
                      Kubernetes Cluster (dev/prod)
                                  |
                                  v
                 Deployment -> Service -> Ingress -> End Users
                                  |
                                  v
                       PersistentVolumeClaim (/app/data)
```

## Kubernetes Layout

- Base manifests (`k8s/base`) define reusable app resources.
- Overlay manifests (`k8s/overlays/dev`, `k8s/overlays/prod`) define environment-specific image tags, scaling, and ingress hostnames.
- `Deployment` uses probes on `/health` and persists form data via PVC.

## Release Flow

1. Build and push image to Docker Hub.
2. Update overlay tag (`newTag`) in Kustomize.
3. Push manifest commit.
4. ArgoCD detects Git change and syncs automatically.
5. Kubernetes rolls out new pods.

## Runtime Ports and Endpoints

- Container port: `3000`
- Service port: `80`
- Probe endpoint: `GET /health`
