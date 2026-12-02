
const hobbies = {
  car: {
    name: "자동차·레이싱",
    movies: [
      "Ford v Ferrari",
      "F1: the movie",
      "Fast & Furious",
      "Gran Turismo"
    ],
    book: "자동차 모터스포츠 레이싱 공기역학"
  },
  game: {
    name: "게임",
    movies: [
      "Ready Player One",
      "Free Guy",
      "The Super Mario Bros. Movie",
      "Wreck-It Ralph",
      "Tetris",
      "Tron Legacy"
    ],
    book: "게임 개발 게임 산업"
  },
  travel: {
    name: "여행",
    movies: [
      "The Secret Life of Walter Mitty",
      "The Motorcycle Diaries",
      "Wild",
      "Into the Wild"
    ],
    book: "세계 여행 여행 에세이"
  },
  music: {
    name: "음악",
    movies: [
      "Bohemian Rhapsody",
      "Whiplash",
      "La La Land",
      "Rocketman"
    ],
    book: "음악 작곡 악기"
  }
};

const result = document.getElementById("result");
const books = document.getElementById("videos");
const title = document.getElementById("recommend-title");
const buttons = document.querySelectorAll(".hobby-button");

async function loadHobby(hobbyId) {
  const hobby = hobbies[hobbyId];

  const tmdbKey = getKey("TMDB_KEY");
  const kakaoKey = getKey("KAKAO_REST_KEY");

  result.innerHTML = "";
  books.innerHTML = "";

  title.textContent = hobby.name + "을(를) 좋아한다면";

  if (tmdbKey === "" || kakaoKey === "") {
    setState(result, "error", "TMDB_KEY와 KAKAO_REST_KEY를 확인해 주세요.");
    setState(books, "error", "카카오 REST API 키를 확인해 주세요.");
    return;
  }

  setState(result, "loading", "영화를 불러오는 중입니다.");
  setState(books, "loading", "관련 도서를 불러오는 중입니다.");

  try {
    // 취미와 관련된 영화 여러 개 검색
    const movieResults = await Promise.all(
      hobby.movies.map(function(keyword) {
        return fetchJSON(tmdbUrl("search/movie", {
          query: keyword,
          language: "ko-KR",
          include_adult: "false",
          page: 1
        }));
      })
    );

    // 검색 결과 합치기 및 중복 제거
    const movieList = [];

    movieResults.forEach(function(data) {
      (data.results || []).forEach(function(movie) {
        if (
          movie.poster_path &&
          !movieList.some(function(item) {
            return item.id === movie.id;
          })
        ) {
          movieList.push(movie);
        }
      });
    });

    // 평점과 투표 수를 고려한 정렬
    movieList.sort(function(a, b) {
      const scoreA = a.vote_average * Math.log10(a.vote_count + 1);
      const scoreB = b.vote_average * Math.log10(b.vote_count + 1);
      return scoreB - scoreA;
    });

    const finalMovies = movieList.slice(0, 6);

    // 카카오 책 검색
    const bookUrl =
      "https://dapi.kakao.com/v3/search/book?query=" +
      encodeURIComponent(hobby.book) +
      "&size=4";

    const bookResponse = await fetch(bookUrl, {
      headers: {
        Authorization: "KakaoAK " + kakaoKey
      }
    });

    if (!bookResponse.ok) {
      throw new Error("카카오 책 검색 오류: " + bookResponse.status);
    }

    const bookData = await bookResponse.json();
    const bookList = bookData.documents || [];

    // 영화 표시
    setState(result, finalMovies.length ? "done" : "empty", "");

    if (finalMovies.length === 0) {
      result.innerHTML =
        "<p class='empty-text'>관련 영화를 찾지 못했습니다.</p>";
    } else {
      result.innerHTML = finalMovies.map(function(movie) {
        return `
          <article class="movie-card">
            <img
              src="${escapeHTML(posterUrl(movie.poster_path, "w342"))}"
              alt="${escapeHTML(movie.title)} 포스터">

            <div class="movie-info">
              <h3>${escapeHTML(movie.title)}</h3>
              <p>개봉일: ${escapeHTML(movie.release_date || "정보 없음")}</p>
              <p class="rating">
                ★ ${Number(movie.vote_average || 0).toFixed(1)} / 10
              </p>
              <p class="overview">
                ${escapeHTML(movie.overview || "줄거리 정보가 없습니다.")}
              </p>
            </div>
          </article>
        `;
      }).join("");
    }

    // 책 표시
    setState(books, bookList.length ? "done" : "empty", "");

    if (bookList.length === 0) {
      books.innerHTML =
        "<p class='empty-text'>관련 도서를 찾지 못했습니다.</p>";
    } else {
      books.innerHTML = bookList.map(function(book) {
        const authors = book.authors
          ? book.authors.join(", ")
          : "저자 정보 없음";

        const image = book.thumbnail
          ? `<img src="${escapeHTML(book.thumbnail)}" alt="${escapeHTML(book.title)} 표지">`
          : "<div class='book-fallback'>책</div>";

        return `
          <article class="book-card">
            ${image}

            <div class="book-info">
              <h3>${escapeHTML(book.title)}</h3>
              <p>저자: ${escapeHTML(authors)}</p>
              <p>출판사: ${escapeHTML(book.publisher || "정보 없음")}</p>
              <p>${escapeHTML(book.contents || "책 소개가 없습니다.")}</p>
              <a href="${escapeHTML(book.url || "#")}"
                target="_blank"
                rel="noopener noreferrer">
                도서 정보 보기
              </a>
            </div>
          </article>
        `;
      }).join("");
    }

  } catch (err) {
    setState(result, "error", "영화 정보를 불러오지 못했습니다: " + err.message);
    setState(books, "error", "도서 정보를 불러오지 못했습니다: " + err.message);
  }
}

// 취미 버튼 이벤트
buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    buttons.forEach(function(item) {
      item.classList.remove("active");
    });

    button.classList.add("active");
    loadHobby(button.dataset.hobby);
  });
});

// 처음 화면은 자동차·레이싱
loadHobby("car");
