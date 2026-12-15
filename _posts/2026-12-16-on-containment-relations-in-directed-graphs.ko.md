## On Containment Relations in Directed Graphs

*그래프 이론 · 응용수학 · 박사학위 논문*

<table class="graph-publication-details"><colgroup><col class="graph-meta-label"><col></colgroup><thead><tr><th colspan="2">논문 정보</th></tr></thead><tbody>
<tr><td>저자</td><td>김일희 (Ilhee Kim)</td></tr>
<tr><td>기관</td><td>Princeton University</td></tr>
<tr><td>전공</td><td>Applied and Computational Mathematics</td></tr>
<tr><td>발행 연도</td><td>2013</td></tr>
<tr><td>문서 유형</td><td>박사학위 논문</td></tr>
<tr><td>읽기 범위</td><td>초록</td></tr>
<tr><td>읽은 날짜</td><td>2026년 12월 16일</td></tr>
</tbody></table>

**원문 출처:** [Princeton University — 박사학위 논문 PDF](https://theses-dissertations.princeton.edu/server/api/core/bitstreams/1a69323d-cf58-42e6-bc54-2f9afb362f4b/content)

---

## 초록의 구조

![연구 배경과 네 가지 연구 성과](assets/images/graph-abstract-ko.svg)

## 초록 요약

### 1. 연구 배경

Induced Subgraph, Minor, Immersion 등의 그래프 포함 관계는 유향 그래프로 확장될 수 있습니다. 이 논문은 이러한 포함 관계에 관한 새로운 연구 결과를 제시합니다.

### 2. Butterfly Minors

Butterfly Minor는 새로운 유향 순환을 만들지 않는 간선 축약을 통해 기존 Minor 관계를 유향 그래프로 확장합니다. 저자는 모든 Semi-complete Digraph의 클래스가 이 관계에서 WQO임을 증명합니다.

### 3. Strong Minors

Strong Minor에서는 강하게 연결된 부분 유향 그래프를 하나의 정점으로 축약할 수 있습니다. 저자는 모든 Semi-complete Digraph의 클래스가 이 관계에서 WQO임을 증명하고, 일부 더 큰 클래스에서는 WQO 결과가 성립하지 않음을 보입니다.

### 4. Immersions

Immersion은 정점을 정점으로, 간선을 대응하는 정점들을 연결하며 쌍별로 간선을 공유하지 않는 유향 경로로 대응시킵니다. Immersion 판별은 일반적으로 어렵지만, 저자는 일부 작은 고정 유향 그래프에 대해 다항 시간 알고리즘의 존재를 증명합니다.

### 5. Subtournaments

어떤 토너먼트 집합의 원소도 부분 토너먼트로 포함하지 않는 토너먼트들의 색칠수에 공통 상한이 존재하면 그 집합을 Heroic Set이라고 합니다. 저자는 모든 Hero를 구성한 선행 연구를 바탕으로 일반 Heroic Set에 관한 결과를 제시합니다.

## 연구 방법론

*초록을 읽으며 파악한 연구 접근 방식에 대한 개인적인 분석입니다.*

- 기존 개념의 확장 (Extension)
- 수학적 성질의 증명 (Proof)
- 정리가 성립하는 범위와 한계 규명 (Limitations)
- 해결 가능한 특수한 경우의 탐색 (Tractable Special Cases)
- 기존 결과의 일반화 (Generalization)

## 수학적 개념

*학습용 개념 정리이며 초록의 직접 인용이 아닙니다.*

| 개념 | 정의 |
|---|---|
| Semi-complete Digraph | 서로 다른 두 정점 사이에 적어도 한 방향의 간선이 존재하는 유향 그래프입니다. |
| Butterfly Minor | 새로운 유향 순환을 만들지 않는 간선의 축약을 허용하는 포함 관계입니다. |
| Strong Minor | 강하게 연결된 부분 유향 그래프의 축약을 허용하는 포함 관계입니다. |
| WQO | 모든 무한 수열에서 앞선 원소가 뒤의 원소보다 관계상 작거나 같은 쌍이 존재하는 성질입니다. |
| Immersion | 정점을 정점으로, 간선을 대응하는 정점들을 연결하는 쌍별 간선 비공유 유향 경로로 대응시키는 관계. |
| Tournament | 서로 다른 두 정점 사이에 정확히 한 방향의 간선이 존재하는 유향 그래프입니다. |
| Chromatic Number | 단색 순환 삼각형을 방지하는 최소 색상 수입니다. |
| Heroic Set | 원소를 부분 토너먼트로 금지하면 색칠수가 일률적으로 제한되는 토너먼트 집합입니다. |

## 수학적 표기법

*다음 수학적 표기법은 논문 초록에 직접 제시된 것은 아니며, 관련 개념의 이해를 돕기 위해 참고용으로 정리했습니다.*

- **Well-Quasi-Ordering**

  $$\forall (x_n)_{n\ge1},\ \exists i<j:\ x_i\preceq x_j$$

  해당 클래스의 모든 무한 수열에서 주어진 순서 관계를 만족하는 쌍이 존재합니다.

- **Strong Connectivity**

  $$\forall u,v\in V,\quad u\leadsto v$$

  모든 정점에서 다른 모든 정점으로 도달할 수 있습니다.

- **Pairwise Edge-Disjoint Paths**

  $$E(P_i)\cap E(P_j)=\varnothing,\quad i\ne j$$

  경로끼리 정점을 공유할 수 있지만 간선을 공유할 수는 없습니다.

- **Number of Edges in a Tournament**

  $$|E|=\binom{n}{2}=\frac{n(n-1)}{2}$$

  정점 두 개를 선택할 때마다 정확히 하나의 유향 간선이 존재합니다.

## Willo's Insight 💬

어려운 건 영어보다 수학이었습니다. 학부 이산수학 수업에서 그래프 이론을 정말 재밌게 공부했는데 그것과는 차원이 다르다는 것을... 느꼈네요. 특히 Immersion과 Heroic Set 부분에서 한참 뇌가 멈췄습니다. ㅎㅎ;;;

그래도 시간을 충분히(....in polynomial time ㅎㅎ) 들이면 더 이해할 수 있을 것 같아요. 포기하지 않고 수학적 개념까지 생각해보며 초록이라도 끝까지 읽었다는 게 일단 뿌듯합니다.

<p class="personal-aside"><em>Heroic Set에 도착했을 때는 이미 뇌가 퇴근했습니다.</em></p>

<figure class="journal-aside-photo professor-reaction">
<img src="assets/images/how-my-professor-sees-me.gif" alt="How my professor sees me" width="320">
<figcaption align="left"><em>(교수님 죄송합니다)</em></figcaption>
</figure>

<hr class="journal-section-divider">

### 키워드

`Directed Graphs` `Butterfly Minors` `Strong Minors` `Immersions` `Tournaments` `WQO`

### 참고문헌

Kim, I. (2013). *On Containment Relations in Directed Graphs.* Ph.D. dissertation, Princeton University.

[원문 PDF](https://theses-dissertations.princeton.edu/server/api/core/bitstreams/1a69323d-cf58-42e6-bc54-2f9afb362f4b/content)
