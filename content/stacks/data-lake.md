---
id: data-lake
name: Data Lake
category: data
tagline: 원시·반정형·구조화 데이터를 통합 저장하는 아키텍처
related: [s3, parquet, iceberg, spark]
---

## 개요
다양한 형식의 데이터(원시 로그, 반정형 JSON, 구조화 테이블 등)를 변환 없이 그대로 오브젝트 스토리지에 모아두고, 필요 시점에 schema-on-read로 분석하는 아키텍처.

## 핵심 특징
- 저렴한 오브젝트 스토리지(S3/GCS) 위에 파일 단위로 적재
- 컴퓨팅(Spark/Trino/DuckDB)과 스토리지 분리
- 다양한 포맷 혼재 가능 (Parquet, ORC, Avro, JSON)
- Schema-on-read: 쓸 때가 아니라 읽을 때 스키마 적용

## Medallion 아키텍처
계층화로 신뢰도와 사용성을 조직:
- **Bronze (Raw)**: 외부에서 받은 원본 그대로
- **Silver (Cleaned)**: 정제·중복 제거·표준화
- **Gold (Curated)**: 도메인별 분석용 마트

## 한계와 Lakehouse로의 진화
- 순수 Data Lake는 트랜잭션·스키마 진화·인덱싱이 약함 → "Data Swamp" 위험
- Apache Iceberg / Delta Lake / Hudi 같은 **테이블 포맷**이 ACID/스키마 진화/시간 여행을 제공해 **Lakehouse**로 발전
- Polaris / Nessie 같은 REST 카탈로그로 다중 엔진 공유

## 메모
- 비교: Data Warehouse(정형 / schema-on-write) ↔ Data Lake(혼재 / schema-on-read) ↔ Lakehouse(둘의 결합)
- DQ는 단계별로: Raw(row count·스키마·null 비율), Silver/Gold(파일 존재·필수 컬럼), 테이블(OpenMetadata + SQL Test)
