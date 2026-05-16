---
id: redis
name: Redis
category: database
tagline: 인메모리 키-밸류 데이터 스토어
---

## 개요
메모리에 데이터를 보관하는 초고속 키-밸류 스토어. 캐시, 세션, pub/sub, 큐 등 다양하게 활용.

## 데이터 타입
- String, List, Set, Sorted Set (ZSET), Hash, Stream, Bitmap, HyperLogLog

## 자주 쓰는 패턴
- **캐시**: `SET key value EX 60`
- **분산 락**: SET NX + 만료
- **세션 저장소**: 짧은 TTL
- **레이트 리미팅**: INCR + EXPIRE

## 메모
- 영속성: RDB 스냅샷 / AOF 로그 선택
- Redis 7+ 부터 functions, Sharded pub/sub 등 추가
