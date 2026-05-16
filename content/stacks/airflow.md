---
id: airflow
name: Apache Airflow
category: data
tagline: 코드로 정의하는 데이터 워크플로 오케스트레이터
related: [spark, openmetadata]
---

## 개요
Python으로 DAG(Directed Acyclic Graph)를 작성해 배치 데이터 파이프라인을 스케줄/모니터링하는 도구.

## 핵심 컨셉
- **DAG**: 태스크 의존 관계 그래프
- **Operator**: 한 단위 작업 (BashOperator, PythonOperator, SparkSubmitOperator, KubernetesPodOperator 등)
- **Scheduler**: DAG 평가 후 실행 대상 큐잉
- **Executor**: 로컬 / Celery / Kubernetes 등 실행 방식 선택
- **XCom**: 태스크 간 작은 데이터 교환

## 자주 쓰는 패턴
```python
@dag(schedule="@daily", catchup=False)
def my_pipeline():
    extract() >> transform() >> load()
```
- `@task` 데코레이터 기반 TaskFlow API
- `KubernetesPodOperator`로 격리된 컨테이너에서 실행

## 메모
- "데이터 이동 자체"보다 "스케줄/의존성/리트라이" 관리에 강점
- 비슷한 카테고리: Prefect, Dagster, Argo Workflows
