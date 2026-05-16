---
id: postgresql
name: PostgreSQL
category: database
tagline: 오픈소스 표준급 관계형 DB
---

## 개요
ACID, MVCC, 풍부한 데이터 타입과 확장 생태계를 갖춘 오픈소스 RDBMS. AWS에서는 RDS for PostgreSQL / Aurora PostgreSQL로 매니지드 운영.

## 강점
- 트랜잭션 무결성, 외래키, 제약조건
- JSONB로 반정형 데이터 처리
- 확장: PostGIS(지리), pgvector(벡터), pg_trgm(유사도)
- 윈도우 함수, CTE, Materialized View 등 고급 SQL

## 메모
- 인덱스: B-tree(기본), GIN(JSONB/전문검색), GiST(공간), BRIN(시계열)
- `EXPLAIN ANALYZE`로 쿼리 플랜 확인
- 분석 워크로드가 늘면 S3 + Iceberg + Trino로 레이크하우스 전환 검토
