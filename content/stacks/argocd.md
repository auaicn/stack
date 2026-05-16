---
id: argocd
name: ArgoCD
category: devops
tagline: Kubernetes용 GitOps 지속 배포 도구
related: [kubernetes, helm, github-actions]
---

## 개요
Git 리포지토리를 단일 진실의 원천(Single Source of Truth)으로 삼아, 클러스터 상태를 Git 매니페스트에 맞춰 자동 동기화하는 GitOps 도구.

## 핵심
- **Application**: Git 경로 ↔ 클러스터 네임스페이스 매핑
- **ApplicationSet**: 템플릿 기반으로 다수 Application을 일괄 생성 — 신규 서비스가 추가돼도 별도 설정 없이 일관된 배포
- **Sync**: Git → 클러스터 (auto-sync / pruning / self-heal)
- **Web UI / CLI**: 동기화 상태·리비전 비교

## 메모
- 매니페스트 형식: 직접 YAML / Helm / Kustomize / Jsonnet
- 이미지 태그를 Helm Chart 리포와 분리하면 차트 리포의 불필요한 커밋이 줄어들고 추적성↑
- CI(GitHub Actions/Jenkins) → 이미지 빌드/푸시 → Git 태그 업데이트 → ArgoCD가 감지해 배포
