---
id: jenkins
name: Jenkins
category: devops
tagline: 표준급 자체 호스팅 CI/CD 서버
related: [github-actions, docker]
---

## 개요
자체 호스팅 CI/CD 서버. 거대한 플러그인 생태계와 빌드 노드/에이전트 기반 수평 확장.

## 핵심
- **Jenkinsfile**: 파이프라인을 Groovy DSL로 정의
- **Declarative / Scripted Pipeline**
- **Multibranch Pipeline**: PR/브랜치별 자동 빌드
- **Agent / Node**: 빌드를 실행할 노드 분리

## 메모
- 사내 빌드 환경 통제가 필요할 때 GitHub Actions 대신 또는 함께 사용
- 패턴: GitHub Actions → Jenkins 빌드 → Docker Registry 푸시 → 이미지 태그 리포 갱신 → ArgoCD 동기화
