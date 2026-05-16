---
id: github-actions
name: GitHub Actions
category: devops
tagline: GitHub 내장 CI/CD
related: [jenkins, argocd, docker]
---

## 개요
워크플로(YAML)로 빌드·테스트·배포를 자동화하는 GitHub 내장 CI/CD. `.github/workflows/`에 정의.

## 컨셉
- **Workflow**: 트리거 + 잡들의 묶음
- **Job**: 러너에서 실행되는 스텝 모음
- **Step**: 셸 명령 또는 `uses: actions/...`
- **Trigger**: `push`, `pull_request`, `schedule`, `workflow_dispatch` 등

## 메모
- 시크릿은 Repository / Organization Secrets에 저장
- 매트릭스 빌드 (`strategy.matrix`)로 다중 OS/버전 병렬 실행
- Jenkins와 혼용: GitHub Actions에서 트리거 → Jenkins 빌드 → 이미지 푸시 → ArgoCD 동기화
