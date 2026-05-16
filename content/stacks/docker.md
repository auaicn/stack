---
id: docker
name: Docker
category: devops
tagline: 컨테이너화의 사실상 표준
related: [kubernetes]
---

## 개요
앱과 런타임을 이미지로 패키징하여 어디서나 동일하게 실행하는 컨테이너 플랫폼.

## 핵심
- **이미지 vs 컨테이너**: 이미지는 스냅샷, 컨테이너는 실행 인스턴스
- **레이어 캐시**: Dockerfile 명령마다 레이어 → 잘 변하지 않는 단계를 위로
- **멀티 스테이지 빌드**: 빌드용/런타임용 이미지 분리
- **Docker Registry**: 이미지 저장소 (Docker Hub / GHCR / ECR / 사내 Registry)

## 자주 쓰는 명령
```bash
docker build -t myapp .
docker run -p 3000:3000 myapp
docker compose up -d
```
