---
id: pandas
name: Pandas
category: data
tagline: Python의 표준 데이터프레임 분석 라이브러리
related: [python, spark]
---

## 개요
2차원 표 형태 데이터를 다루는 표준 라이브러리. CSV/Parquet/SQL 등 다양한 소스 로드.

## 핵심
- `DataFrame` / `Series`
- 그룹 연산: `groupby`, `agg`, `pivot`
- I/O: `read_csv`, `read_parquet`, `to_sql`

## 메모
- 단일 머신/메모리 한계 → 대용량은 Spark/Dask/Polars로 확장
- Spark에는 `pandas_udf` / `mapInPandas`로 통합 가능 (단, JSON 직렬화 반복 시 OOM 주의 → 데이터 타입·구조 최적화 필요)
- 2.x부터 Arrow 백엔드, copy-on-write로 메모리/성능 개선
