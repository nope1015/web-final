# HOBBY MOVIE
- 한 줄 소개 : 사용자가 좋아하는 취미를 선택하면 관련 영화와 영상을 추천하는 사이트입니다.
- 만든 사람 : nope1015

## 쓰는 API
| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
| TMDB API | TMDB | https://api.themoviedb.org/3/search/movie?api_key=KEY&query=레이싱 | TMDB_KEY | https://www.themoviedb.org/settings/api 에서 발급 후 기록 |
| YouTube Data API v3 | Google | https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=자동차&key=KEY | YOUTUBE_API_KEY | https://console.cloud.google.com/ 에서 YouTube Data API v3 사용 설정 및 키 발급 후 기록 |

## 가져가는 법(받는 사람이 할 일)
1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다: `{ id: "nope1015", name: "HOBBY MOVIE" },`
3. 키는 이 폴더의 keys.js에 들어 있으므로 별도로 복사할 필요가 없습니다.

## 출처
- 영화 정보와 포스터: TMDB API, https://www.themoviedb.org/documentation/api
- 취미 관련 영상 검색: YouTube Data API v3, https://developers.google.com/youtube/v3
- YouTube 영상은 원본 YouTube 페이지로 연결됩니다.

## 생성형 AI 사용 내역
- 2026-12-02, 페이지 구조와 API 연결 예시 작성 요청, 기본 HTML/CSS/JavaScript 구성에 활용했습니다.
