---
id: parquet
name: Apache Parquet
category: data
tagline: 컬럼 지향 데이터 파일 포맷
related: [iceberg, spark, duckdb, s3, data-lake]
---

## 개요
대용량 분석 워크로드에 최적화된 컬럼 지향 바이너리 포맷. 압축률·스캔 성능이 뛰어나 데이터 레이크의 사실상 표준.

## 강점
- 컬럼별 인코딩 (Dictionary, RLE) → 압축률 ↑
- Column Pruning (필요한 컬럼만 읽기)
- Predicate Pushdown (min/max 통계)
- 자가 기술적(self-describing) — 스키마 내장

## 메모
- 작은 파일 다수보다 64~256MB 수준이 효율적 → Spark에서 `coalesce`로 정리
- 비교: ORC(Hive 친화), Avro(row 지향)
