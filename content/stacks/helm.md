---
id: helm
name: Helm
category: devops
tagline: Kubernetes 매니페스트의 패키지 매니저
related: [kubernetes, argocd]
---

## 개요
Kubernetes 리소스 묶음을 "Chart"라는 패키지 단위로 템플릿화·버전관리·배포하는 도구.

## 핵심 컨셉
- **Chart**: 템플릿 + 기본값(`values.yaml`)의 묶음
- **Release**: 클러스터에 설치된 Chart 인스턴스 (이름 + 네임스페이스)
- **Repository**: Chart를 저장/배포하는 곳 (OCI 레지스트리 지원)
- **Templating**: Go template 문법으로 YAML 동적 생성

## 자주 쓰는 명령
```bash
helm repo add bitnami https://charts.bitnami.com/bitnami
helm install my-app bitnami/nginx -f values.yaml
helm upgrade --install my-app ./chart -n prod
helm rollback my-app 2
```

## 메모
- "환경별 values 파일"(`values.dev.yaml` / `values.prod.yaml`)로 동일 차트를 멀티 환경에 재사용
- 대안: Kustomize(템플릿 없는 오버레이), Argo CD(GitOps와 결합)
- Helm 3부터 Tiller 제거 — 클러스터 사이드 컴포넌트 없음
