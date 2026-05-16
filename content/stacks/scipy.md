---
id: scipy
name: SciPy
category: data
tagline: Python 과학·수치해석 라이브러리
related: [python, quantlib]
---

## 개요
NumPy 위에서 동작하는 과학 계산 라이브러리. 최적화·수치해석·통계·선형대수·신호 처리.

## 자주 쓰는 모듈
- `scipy.optimize`: Newton-Raphson, Brent 등 IRR/근 찾기
- `scipy.stats`: 분포·검정
- `scipy.linalg`: 선형대수
- `scipy.integrate`: 수치 적분

## 메모
- 채권 YTM처럼 시장 가격을 만족시키는 IRR은 `optimize.brentq` / `optimize.newton`이 유용
- QuantLib 내장 계산과 별도로 SciPy로 IRR을 산출해 교차검증 가능
