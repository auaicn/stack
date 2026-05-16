---
id: quantlib
name: QuantLib
category: data
tagline: C++/Python 정량 금융 라이브러리
related: [python, scipy]
---

## 개요
파생상품 가격 결정, 채권 분석, 이자율 모델 등 정량 금융 계산을 위한 오픈소스 라이브러리.

## 핵심
- 채권 현금흐름 생성 (Fixed, Zero-Coupon, Callable 등)
- 수익률(YTM)·Duration·Convexity 계산
- 이자율 곡선, 데이트/캘린더, day-count convention

## 메모
- Python 바인딩: `QuantLib-Python`
- 실데이터 적용 시 입력 파라미터 매핑(쿠폰 구조, stub 기간, 비정형 만기 등)이 핵심
- 시장 가격 기준 IRR이 필요하면 QuantLib 결과 외에 SciPy로 별도 산출해 비교
