# Reading Journal

영어 아티클 학습 기록을 모으는 정적 웹사이트입니다.

## 실행

1. 저장소를 VS Code로 엽니다.
2. **Live Server** 확장을 설치합니다.
3. 루트의 `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다.

npm 설치, Ruby, Jekyll, 번들러, 빌드 명령은 필요 없습니다. 파일을 더블클릭하는 `file://` 방식은 `fetch()` 제한 때문에 지원하지 않습니다. 반드시 Live Server 같은 정적 HTTP 서버를 사용합니다. 저장소를 하위 폴더에 열어도 상대 경로로 작동합니다.

## 파일 구조

| 파일 | 역할 |
| --- | --- |
| `index.html` | 공통 HTML, 사이드바, 목록·소개·본문 화면, 카드 템플릿, SVG 아이콘 |
| `assets/style.css` | 기존 디자인 토큰, 레이아웃, 모바일·다크 모드 |
| `assets/js/app.js` | 실행 시작, URL 상태, 화면 전환, 검색·필터·정렬 연결 |
| `assets/js/posts.js` | JSON·Markdown 읽기, 본문 검색, Marked 변환 및 DOMPurify 정화 |
| `assets/js/ui.js` | 테마 저장, 모바일 메뉴, 연월 메뉴, MathJax 로딩 |
| `data/posts.json` | 게시물 정보의 유일한 기준 |
| `_posts/` | Markdown 원문 |
| `templates/post.md` | 새 글 본문 템플릿 |
| `journal/연/월/일/제목/index.html` | 기존 게시물 주소를 새 주소로 연결하는 호환 페이지 |
| `.nojekyll` | GitHub Pages에서 파일을 그대로 게시하도록 설정 |
| `assets/vendor/` | 실행에 필요한 고정 버전 라이브러리와 라이선스 |

글 작성 방법은 [POSTING.md](POSTING.md)를 참고합니다.

## 화면과 주소

- 전체 목록: `/`
- 소개: `/#about`
- 게시물: `/?post=게시물-ID`
- 분야: `/?category=Society`
- 연도: `/?year=2026`
- 월: `/?month=2026-12`
- 본문 검색: `/?q=검색어`
- 오래된순: `/?sort=asc`

분야·기간·검색·정렬은 함께 사용할 수 있습니다. 브라우저 뒤로 가기도 지원합니다. 이전 `/journal/.../` 링크는 호환 페이지를 거쳐 새 게시물 주소로 이동합니다. 기존 Markdown과 메타데이터는 보존되어 있습니다.

## GitHub Pages 배포

저장소 **Settings → Pages → Deploy from a branch → main → / (root)** 를 사용합니다. main에 커밋하면 HTML·CSS·JS·JSON·Markdown이 그대로 게시됩니다. 별도 사이트 빌드나 사용자 정의 Actions 워크플로는 없습니다. GitHub가 자체 게시 작업을 수행할 때에도 `.nojekyll` 덕분에 Jekyll 변환은 하지 않습니다.

화면이 이전 버전으로 보이면 강력 새로고침을 사용합니다. CSS나 앱 진입 파일을 수정할 때는 `index.html`의 `?v=static-1` 값을 올려 캐시를 갱신할 수 있습니다. 게시물 JSON과 Markdown은 요청 시 재검증합니다.

## 외부 코드

- **Marked 18.4.1**: Markdown 변환. `assets/vendor/marked.esm.js`, MIT 라이선스.
- **DOMPurify 3.5.1**: Marked 결과를 표시하기 전에 HTML 정화. `assets/vendor/purify.es.mjs`, Apache-2.0 또는 MPL-2.0 라이선스.
- **MathJax 3.2.2**: 기존 수식 지원 유지. 수식이 있는 글을 열 때 무료 CDN에서 로드합니다. `ui/safe`를 사용합니다.
- **Inter / Pretendard**: 기존 무료 글꼴 CDN 유지. 연결되지 않으면 시스템 글꼴로 표시합니다.

Marked와 DOMPurify는 로컬 파일로 저장되어 있어 실행 시 npm이나 해당 라이브러리 CDN이 필요 없습니다. 업데이트할 때는 각 공식 npm 패키지의 배포 파일과 라이선스를 함께 교체하고, HTML 정화와 수식 테스트를 다시 확인합니다. 사용자 작성 코드는 라이브러리 폴더와 분리되어 있습니다.
