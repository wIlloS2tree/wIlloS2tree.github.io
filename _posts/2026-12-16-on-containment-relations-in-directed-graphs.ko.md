| 논문 정보 | |
|---|---|
| 저자 | Ilhee Kim |
| 기관 | Princeton University |
| 전공 | Applied and Computational Mathematics |
| 발행 연도 | 2013 |
| 문서 유형 | 박사학위 논문 |
| 읽기 범위 | 초록 |
| 읽은 날짜 | 2026년 12월 16일 |

## 초록의 구조

![연구 배경과 네 가지 연구 성과](assets/images/graph-abstract-ko.svg)

## 연구 배경

기존 그래프의 포함 관계는 유향 그래프로 확장될 수 있다. 이 논문은 관련 구조적·계산적 성질에 관한 네 가지 연구 결과를 제시한다.

## 주요 연구 결과

### I. Butterfly Minors

모든 Semi-complete Digraph의 클래스가 Butterfly Minor 관계에서 WQO임을 증명한다. 예시에서는 u의 나가는 간선이 하나이거나 v의 들어오는 간선이 하나인 간선 u → v를 축약할 수 있다.

<div class="graph-lab" data-kind="butterfly"></div>

### II. Strong Minors

Strong Minor 관계에서 WQO가 성립하며 일부 확장된 클래스에서는 WQO 결과가 성립하지 않음을 증명한다. 강하게 연결된 부분 유향 그래프를 하나의 정점으로 축약할 수 있다.

<div class="graph-lab" data-kind="strong"></div>

### III. Immersions

Immersion 판별은 일반적으로 어렵지만 일부 작은 고정 유향 그래프에 대해 다항 시간 알고리즘의 존재를 증명한다. 서로 다른 정점을 서로 다른 정점으로, 간선을 쌍별로 간선이 겹치지 않는 유향 경로로 대응시킨다.

<div class="graph-lab" data-kind="immersion"></div>

### IV. Subtournaments

모든 Hero를 구성한 선행 연구를 바탕으로 일반 Heroic Set에 관한 결과를 제시한다. Heroic Set의 원소를 부분 토너먼트로 포함하지 않는 토너먼트들의 색칠수에는 공통 상한이 존재한다.

<div class="graph-lab" data-kind="tournament"></div>

*인터랙티브 시각화는 학습용 예시이며 논문의 실제 그림이나 증명이 아니다.*

## 수학적 개념

| 개념 | 정의 |
|---|---|
| Semi-complete Digraph | 서로 다른 두 정점 사이에 적어도 한 방향의 간선이 존재하는 유향 그래프. |
| Butterfly Minor | 삭제와 특정 조건을 만족하는 간선 축약을 이용하는 포함 관계. |
| Strong Minor | 강하게 연결된 부분 유향 그래프의 축약을 허용하는 포함 관계. |
| WQO | 모든 무한 수열에서 앞선 원소가 뒤의 원소보다 관계상 작거나 같은 쌍이 존재하는 성질. |
| Immersion | 정점의 단사 대응과 쌍별로 간선이 겹치지 않는 유향 경로의 대응. |
| Tournament | 서로 다른 두 정점 사이에 정확히 한 방향의 간선이 존재하는 유향 그래프. |
| Chromatic Number | 단색 순환 삼각형을 방지하는 최소 색상 수. |
| Heroic Set | 원소를 부분 토너먼트로 금지하면 색칠수가 일률적으로 제한되는 토너먼트 집합. |

## 주요 수학적 표기

**Well-Quasi-Ordering**

$$\forall (x_n)_{n\ge1},\ \exists i<j:\ x_i\preceq x_j$$

해당 클래스의 모든 무한 수열에서 주어진 순서 관계를 만족하는 쌍이 존재한다.

**Strong Connectivity**

$$\forall u,v\in V,\quad u\leadsto v$$

모든 정점에서 다른 모든 정점으로 도달할 수 있다.

**Pairwise Edge-Disjoint Paths**

$$E(P_i)\cap E(P_j)=\varnothing,\quad i\ne j$$

경로끼리 정점을 공유할 수 있지만 간선을 공유할 수는 없다.

**Number of Edges in a Tournament**

$$|E|=\binom{n}{2}=\frac{n(n-1)}{2}$$

정점 두 개를 선택할 때마다 정확히 하나의 유향 간선이 존재한다.

## Willo's Insight 💬

기존 개념의 확장, 정리의 증명과 한계 규명, 해결 가능한 특수한 경우의 탐색, 일반화라는 연구 방법을 살펴봤다. 이러한 접근은 금융수학과 최적화에도 적용된다.

영어 자체보다 수학이 어려웠다. 학부 그래프 이론은 재미있었지만 전문적인 수학 연구와는 상당한 차이가 있었다. 시간을 충분히 들이면 더 이해할 수 있다고 생각한다. 무엇보다 초록 23문장을 끝까지 읽어서 뿌듯하다. 앞으로 금융공학과 양자 연구 초록도 읽어보고 싶다.

<p class="personal-aside"><em>Heroic Set에 도착했을 때는 이미 뇌가 퇴근했다. ㅎㅎ</em></p>

<hr class="journal-section-divider">

### 키워드

`Directed Graphs` `Butterfly Minors` `Strong Minors` `Immersions` `Tournaments` `WQO`

### 참고문헌

Kim, I. (2013). *On Containment Relations in Directed Graphs.* Ph.D. dissertation, Princeton University.

[원문 PDF](https://theses-dissertations.princeton.edu/server/api/core/bitstreams/1a69323d-cf58-42e6-bc54-2f9afb362f4b/content)
