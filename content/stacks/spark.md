---
id: spark
name: Apache Spark
category: data
tagline: 범용 분산 데이터 처리 엔진
related: [iceberg, airflow, pandas, parquet]
---

## 개요
대규모 데이터를 클러스터에서 병렬 처리하는 분산 컴퓨팅 엔진. 배치 ETL, 스트리밍, ML, 인터랙티브 SQL을 한 엔진에서.

## 핵심 컨셉
- **RDD → DataFrame / Dataset**: 고수준 API가 표준
- **Catalyst Optimizer**: SQL/DataFrame을 분석/최적화 → 물리 플랜 생성
- **Tungsten**: 메모리/코드 생성 최적화
- **Lazy Execution**: 액션(`show`, `write`)이 호출되어야 실제 실행

## 주요 모듈
- Spark SQL / DataFrames
- Structured Streaming (마이크로 배치 / Continuous)
- MLlib
- GraphX

## 메모
- 셔플(shuffle)이 가장 비싸다 — 파티셔닝, 브로드캐스트 조인 활용
- Iceberg/Delta/Hudi 같은 테이블 포맷과 결합해 데이터 레이크하우스 구성
- Kubernetes 또는 YARN 위에서 운영, 클라우드는 EMR/Databricks/Dataproc
