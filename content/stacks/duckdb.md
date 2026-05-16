---
id: duckdb
name: DuckDB
category: database
tagline: 분석 워크로드에 특화된 임베디드 OLAP DB
related: [iceberg, parquet]
---

## 개요
SQLite처럼 프로세스 내장으로 실행되는 컬럼 지향 분석 데이터베이스. 별도 서버 없이 단일 파일/메모리 위에서 OLAP 쿼리를 매우 빠르게 처리.

## 강점
- 컬럼 스토어 + 벡터화 실행 엔진 → 큰 집계/스캔이 빠름
- PostgreSQL 방언과 가까운 SQL 문법
- Parquet / CSV / JSON / Iceberg / Delta 직접 쿼리 (외부 파일을 테이블처럼)
- Python/Node/Rust 등 임베디드 바인딩이 풍부

## 자주 쓰는 패턴
```sql
SELECT category, count(*) FROM 's3://bucket/data/*.parquet' GROUP BY 1;
```
- Pandas DataFrame과 zero-copy 인터랙션 (`duckdb.sql("SELECT * FROM df")`)
- 로컬에서 빅데이터 시제품/분석 노트북에 강력

## 메모
- OLAP에 최적화 — 트랜잭션 많은 OLTP에는 적합하지 않음
- 단일 노드 한계: 분산이 필요하면 Spark/Trino 등으로
