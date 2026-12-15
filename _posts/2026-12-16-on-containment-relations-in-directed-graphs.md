| Publication Details | |
|---|---|
| Author | Ilhee Kim |
| Institution | Princeton University |
| Program | Applied and Computational Mathematics |
| Year | 2013 |
| Document Type | Ph.D. Dissertation |
| Reading Scope | Abstract |
| Reading Date | December 16, 2026 |

## Anatomy of the Abstract

![Five paragraphs: background and four research contributions](assets/images/graph-abstract-en.svg)

## Research Background

Classical containment relations can be extended to directed graphs. The dissertation presents four results concerning their structural and computational properties.

## Key Research Findings

### I. Butterfly Minors

The author proves that semi-complete digraphs are well-quasi-ordered under butterfly minors. In the illustrative model, an arc u → v can be contracted when u has only one outgoing arc or v has only one incoming arc.

<div class="graph-lab" data-kind="butterfly"></div>

### II. Strong Minors

The author establishes WQO under strong minors and shows that the WQO statements fail for certain larger classes. A strongly connected subdigraph can be contracted into a single vertex.

<div class="graph-lab" data-kind="strong"></div>

### III. Immersions

Although immersion detection is generally hard, the author proves the existence of polynomial-time algorithms for some small fixed digraphs. Distinct vertices map to distinct vertices, and arcs map to pairwise edge-disjoint directed paths.

<div class="graph-lab" data-kind="immersion"></div>

### IV. Subtournaments

Building on earlier work constructing all heroes, the author presents results on general heroic sets. A heroic set imposes a uniform bound on the chromatic number of tournaments avoiding its members.

<div class="graph-lab" data-kind="tournament"></div>

*The interactive diagrams are illustrative examples, not figures or proofs from the dissertation.*

## Mathematical Concepts

| Concept | Definition |
|---|---|
| Semi-complete digraph | At least one arc between each pair of distinct vertices. |
| Butterfly minor | A containment relation using deletions and eligible arc contractions. |
| Strong minor | A containment relation allowing contraction of strongly connected subdigraphs. |
| WQO | Every infinite sequence contains an earlier element below a later one in the quasi-order. |
| Immersion | An injective vertex mapping with pairwise edge-disjoint directed paths representing arcs. |
| Tournament | Exactly one directed arc between each pair of distinct vertices. |
| Chromatic number | Minimum colors needed to avoid monochromatic cyclic triangles in a tournament. |
| Heroic set | A set of forbidden subtournaments whose avoidance uniformly bounds chromatic number. |

## Selected Mathematical Notations

**Well-Quasi-Ordering**

$$\forall (x_n)_{n\ge1},\ \exists i<j:\ x_i\preceq x_j$$

Every infinite sequence in the quasi-ordered class contains a comparable pair in the indicated order.

**Strong Connectivity**

$$\forall u,v\in V,\quad u\leadsto v$$

Every vertex can reach every other vertex.

**Pairwise Edge-Disjoint Paths**

$$E(P_i)\cap E(P_j)=\varnothing,\quad i\ne j$$

Paths may share vertices but cannot share arcs.

**Number of Edges in a Tournament**

$$|E|=\binom{n}{2}=\frac{n(n-1)}{2}$$

Each unordered pair of vertices contributes exactly one directed arc.

## Willo's Insight 💬

The dissertation illustrates extension, proof, limitations of theorems, tractable special cases, and generalization. These approaches also matter in financial mathematics and optimization.

The English wasn't the hard part. The mathematics was. I enjoyed undergraduate graph theory, but this abstract showed me the difference between studying mathematics and conducting research. With enough time, I believe I could understand more of it. I am proud to have finished all 23 sentences and look forward to exploring financial engineering and quantum research.

<p class="personal-aside"><em>By the time I reached heroic sets, my brain had already clocked out.</em></p>

<hr class="journal-section-divider">

### Keywords

`Directed Graphs` `Butterfly Minors` `Strong Minors` `Immersions` `Tournaments` `WQO`

### Reference

Kim, I. (2013). *On Containment Relations in Directed Graphs.* Ph.D. dissertation, Princeton University.

[Original PDF](https://theses-dissertations.princeton.edu/server/api/core/bitstreams/1a69323d-cf58-42e6-bc54-2f9afb362f4b/content)
