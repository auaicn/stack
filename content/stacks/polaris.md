---
id: polaris
name: Apache Polaris
category: data
tagline: Iceberg를 위한 오픈소스 REST 카탈로그
related: [iceberg, spark]
---

## 개요
Snowflake가 오픈소스로 공개한 Iceberg REST 카탈로그 구현. 여러 엔진(Spark/Trino/Flink/Snowflake 등)이 동일한 Iceberg 테이블을 안전하게 공유하도록 표준 REST 프로토콜을 제공.

## 핵심
- **Iceberg REST Catalog Spec** 구현
- **다중 엔진 접근**: 엔진 종속 없이 같은 테이블 메타데이터를 사용
- **RBAC / 세분화된 권한**: 카탈로그/네임스페이스/테이블 단위 권한
- **Storage Credential Vending**: 클라이언트에 임시 자격증명 발급해 직접 스토리지 접근

## 위치
- Hive Metastore / Glue 같은 기존 카탈로그의 현대적 대안
- 비슷한 카테고리: Nessie, Lakekeeper, Unity Catalog

## 메모
- "데이터는 어디 있나"(스토리지) ↔ "테이블이 무엇인가"(카탈로그)를 분리
- 멀티 엔진 레이크하우스 전략의 핵심 구성요소
