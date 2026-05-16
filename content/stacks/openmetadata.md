---
id: openmetadata
name: OpenMetadata
category: data
tagline: 메타데이터·데이터 품질 관리 오픈소스 플랫폼
related: [iceberg, airflow]
---

## 개요
데이터 카탈로그·계보(lineage)·품질(DQ)·관측을 통합 관리하는 오픈소스 플랫폼.

## 주요 기능
- 카탈로그 + 자동 lineage 추출 (Airflow, dbt, Spark 등 커넥터)
- DQ Test: not null, unique, value range, custom SQL
- Owner / Glossary / Tag로 거버넌스
- API/Webhook으로 외부 연계

## 메모
- 비슷한 카테고리: DataHub, Amundsen, Apache Atlas
- 테이블 단위 품질은 OpenMetadata DQ + 정밀 검증은 SQL Test로 조합
