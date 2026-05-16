---
id: trino
name: Trino
category: data
tagline: 분산 SQL 쿼리 엔진 (구 PrestoSQL)
related: [iceberg, polaris, parquet]
---

## 개요
다양한 데이터 소스(S3 Iceberg/Hive, RDBMS, Kafka 등)를 표준 ANSI SQL로 조회하는 분산 쿼리 엔진. 저장소를 옮기지 않고 in-place로 분석.

## 특징
- MPP(Massively Parallel Processing) 아키텍처
- Catalog → Schema → Table 추상화로 다중 소스 동시 조회 (federated query)
- Iceberg REST 카탈로그(Polaris/Nessie) 직접 지원

## 메모
- AWS Athena가 Trino 기반
- 비교: Presto (원조 포크), Spark SQL, ClickHouse
- Iceberg + S3 + Trino는 레이크하우스의 표준 분석 인터페이스
