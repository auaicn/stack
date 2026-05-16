---
id: kubernetes
name: Kubernetes
category: devops
tagline: 컨테이너 오케스트레이션 표준
related: [docker, helm, argocd, eks]
---

## 개요
컨테이너의 배포·스케일·헬스 관리를 자동화하는 오케스트레이터. 선언적 YAML 매니페스트 기반.

## 주요 오브젝트
- **Pod**: 가장 작은 배포 단위
- **Deployment**: 무중단 배포, 롤링 업데이트
- **Service**: 네트워크 노출 (ClusterIP / NodePort / LoadBalancer)
- **Ingress**: HTTP(S) 라우팅
- **ConfigMap / Secret**: 설정·비밀 분리

## 메모
- `kubectl` 기본 CLI
- 매니페스트 관리: Helm, Kustomize
- 매니지드: EKS (AWS), GKE (GCP), AKS (Azure)
