# HOBBY MOVIE

- 한 줄 소개 : 사용자가 좋아하는 취미를 선택하면 관련 영화와 도서를 추천하는 사이트입니다.
- 만든 사람 : nope1015

## 쓰는 API

| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
| KOBIS API | 영화진흥위원회 | https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=20261201 | KOBIS_KEY | https://www.kobis.or.kr/kobisopenapi 에서 발급 후 기록 |
| TMDB API | TMDB | https://api.themoviedb.org/3/search/movie?api_key=KEY&query=Ready%20Player%20One | TMDB_KEY | https://www.themoviedb.org/settings/api 에서 발급 후 기록 |
| Kakao 책 검색 API | Kakao | https://dapi.kakao.com/v3/search/book?query=자동차 | KAKAO_REST_KEY | https://developers.kakao.com 에서 앱 생성 및 REST API 키 발급 후 기록 |

## 가져가는 법(받는 사람이 할 일)

1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다: `{ id: "nope1015", name: "HOBBY MOVIE" },`
3. TMDB_KEY와 KAKAO_REST_KEY를 이 폴더의 keys.js에 입력합니다.

## 출처

- 국내 영화 박스오피스 정보: KOBIS 영화관입장권통합전산망 API, https://www.kobis.or.kr/kobisopenapi
- 영화 정보와 포스터: TMDB API, https://developer.themoviedb.org/docs
- 취미 관련 도서 정보: Kakao 책 검색 API, https://developers.kakao.com/docs/ko/daum-search/dev-guide
- 영화 및 도서 정보는 각 API의 검색 결과를 활용합니다.

## 생성형 AI 사용 내역
날짜, 질문 요지, 답변 요약, 채택 여부, 관련 파일 :
2026-12-02 | 기획서 양식이 커밋되지 않고 오류가 발생하는 원인 질문 | Git 저장소 초기화 및 설정 문제로 발생할 수 있다고 안내	채택 | 기획서 파일, Git
2026-12-02 | 영화와 책을 연계할 수 있는 API 문의 | 도서 검색 기능 구현을 위해 Kakao Developers의 책 검색 API 추천 | 채택 | app.js, keys.js, README.md
