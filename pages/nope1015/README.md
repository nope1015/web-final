# HOBBY MOVIE

- 한 줄 소개 : 사용자가 좋아하는 취미를 선택하면 관련 영화와 도서를 추천하는 사이트입니다.
- 만든 사람 : nope1015

## 쓰는 API

| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
| TMDB API | TMDB | https://api.themoviedb.org/3/search/movie?api_key=KEY&query=Ready%20Player%20One | TMDB_KEY | https://www.themoviedb.org/settings/api 에서 발급 후 기록 |
| Kakao 책 검색 API | Kakao | https://dapi.kakao.com/v3/search/book?query=자동차 | KAKAO_REST_KEY | https://developers.kakao.com 에서 앱 생성 및 REST API 키 발급 후 기록 |

## 가져가는 법(받는 사람이 할 일)

1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다: `{ id: "nope1015", name: "HOBBY MOVIE" },`
3. TMDB_KEY와 KAKAO_REST_KEY를 이 폴더의 keys.js에 입력합니다.

## 출처

- 영화 정보와 포스터: TMDB API, https://www.themoviedb.org/documentation/api
- 취미 관련 도서 정보: Kakao 책 검색 API, https://developers.kakao.com/docs/latest/ko/daum-search/dev-guide#search-book
- 영화 및 도서 정보는 각 API의 검색 결과를 활용합니다.

## 생성형 AI 사용 내역

- 기획서 양식이 커밋되지 않고 오류가 발생하여 왜 이런 문제가 생기는지 물어봄. | git 저장소가 초기화되지 않아서 그럼 | 
