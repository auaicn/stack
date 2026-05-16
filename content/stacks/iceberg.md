---
id: iceberg
name: Apache Iceberg
category: data
tagline: 데이터 레이크용 오픈 테이블 포맷
related: [spark, duckdb, polaris, trino, parquet, s3]
---

## 개요
S3/GCS 같은 오브젝트 스토리지 위 Parquet 파일에 트랜잭션·스키마 진화·시간 여행을 부여하는 테이블 포맷. "데이터 레이크하우스"의 기반 중 하나.

## 핵심 기능
- **ACID 트랜잭션** (스냅샷 기반)
- **Schema Evolution**: 컬럼 추가/이름 변경/순서 변경을 안전하게
- **Hidden Partitioning**: 쿼리에서 파티션 컬럼을 명시할 필요 없음
- **Time Travel**: 특정 스냅샷/타임스탬프 쿼리
- **파일 포맷 독립**: Parquet, ORC, Avro 지원

## 구조
- Catalog → Table → Metadata (manifest list / manifest files) → Data files (Parquet)
- 카탈로그 구현: Hive Metastore, AWS Glue, REST(Polaris/Nessie/Lakekeeper), JDBC

## 엔진 호환
- Spark, Trino, Flink, Snowflake, DuckDB, Athena 등 다중 엔진에서 같은 테이블 사용

## 메모
- 경쟁/유사 포맷: Delta Lake, Apache Hudi
- "어떤 카탈로그를 쓰느냐"가 운영 핵심
