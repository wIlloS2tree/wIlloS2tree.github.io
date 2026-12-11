# 읽기 기록 추가하기

새 글은 **Markdown 파일 1개 + JSON 항목 1개**로 추가합니다. 빌드나 색인 생성 명령은 없습니다.

## 1. Markdown 본문 작성

`templates/post.md`를 복사해 `_posts/2026-12-12-example-note.md`처럼 저장합니다. 파일명은 날짜와 짧은 영문 이름을 사용하면 찾기 편합니다. 제목·날짜·분야 같은 정보는 다음 단계의 JSON에 적으므로 새 Markdown에는 front matter가 필요 없습니다.

기존 게시물에 남아 있는 `---` 메타데이터 블록은 원문 보존을 위해 그대로 두었습니다. 프로그램은 그 블록을 표시하지 않고, **`data/posts.json`의 정보를 기준으로 사용**합니다. 기존 글의 제목이나 날짜를 바꿀 때도 JSON을 수정합니다.

## 2. posts.json에 추가

`data/posts.json` 배열에 다음 형태의 항목을 추가합니다. 항목 사이에는 쉼표를 넣고 마지막 항목 뒤에는 쉼표를 넣지 않습니다. JSON의 키와 문자열은 큰따옴표로 감쌉니다.

```json
{
  "id": "example-note",
  "title": "글 제목",
  "date": "2026-12-12",
  "category": "Economics & Finance",
  "excerpt": "목록에 표시할 짧은 요약",
  "file": "_posts/2026-12-12-example-note.md",
  "source": "원문 매체명",
  "source_url": "https://example.com/article"
}
```

- 필수: `id`, `title`, `date`, `category`, `file`
- 선택: `excerpt`, `source`, `source_url`
- `id`: 중복되지 않는 영문 소문자·숫자·하이픈. 게시물 주소에 사용하므로 발행 후 유지하는 것이 좋습니다.
- `date`: `YYYY-MM-DD` 형식의 실제 날짜.
- `file`: 실제로 존재하는 `_posts/` 안의 Markdown 경로.
- `source_url`: 원문으로 연결할 HTTP 또는 HTTPS 주소.
- 기존 `legacyUrl` 항목은 이전 링크 보존을 위한 정보입니다. 새 글에는 필요 없습니다.

분야의 내부 값은 다음 중 하나를 정확히 사용합니다.

| 내부 값 | 화면 표시 |
| --- | --- |
| `Economics & Finance` | 경제·금융 |
| `Society` | 사회 |
| `Mathematics & Technology` | 수학·기술 |

## 3. 미리 보고 게시

Live Server에서 새 글, 검색, 날짜·분야 분류를 확인합니다. 두 파일을 함께 main에 커밋하면 GitHub Pages에 반영됩니다. 새 글 주소는 `/?post=example-note`입니다. 기존 글이나 다른 사람의 기록을 덮어쓰지 않습니다.

ChatGPT에는 “POSTING.md에 따라 새 Markdown과 posts.json 항목을 추가해 줘”라고 요청하고, 원문 URL과 학습 기록을 함께 제공하면 됩니다.

## 본문 문법

일반 Markdown의 제목, 표, 목록, 링크, 코드 블록을 지원합니다. 코드에는 언어 이름을 붙일 수 있지만 별도의 문법 강조 라이브러리는 사용하지 않습니다.

인라인 수식은 `$E[X]$` 또는 `\(E[X]\)`를 사용합니다. 독립 수식은 다음처럼 작성합니다.

```text
$$
\operatorname{Var}(X)=E[X^2]-E[X]^2
$$
```

HTML이 포함되어 있어도 표시 전에 DOMPurify로 정화합니다. 스크립트, 이벤트 핸들러, 폼, 인라인 스타일 등은 본문에서 사용할 수 없습니다. 원문은 자신의 말로 요약하고, 공개하고 싶지 않은 개인정보는 커밋하지 않습니다.
