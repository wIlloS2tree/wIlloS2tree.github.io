## On Containment Relations in Directed Graphs

*Graph Theory · Applied Mathematics · Ph.D. Dissertation*

<table class="graph-publication-details"><colgroup><col class="graph-meta-label"><col></colgroup><thead><tr><th colspan="2">Publication Details</th></tr></thead><tbody>
<tr><td>Author</td><td>Ilhee Kim</td></tr>
<tr><td>Institution</td><td>Princeton University</td></tr>
<tr><td>Program</td><td>Applied and Computational Mathematics</td></tr>
<tr><td>Publication Year</td><td>2013</td></tr>
<tr><td>Document Type</td><td>Ph.D. Dissertation</td></tr>
<tr><td>Reading Scope</td><td>Abstract</td></tr>
<tr><td>Reading Date</td><td>December 16, 2026</td></tr>
</tbody></table>

**Original Source:** [Princeton University — Dissertation PDF](https://theses-dissertations.princeton.edu/server/api/core/bitstreams/1a69323d-cf58-42e6-bc54-2f9afb362f4b/content)

---

## Anatomy of the Abstract

![Five paragraphs: background and four research contributions](assets/images/graph-abstract-en.svg)

## Abstract Summary

### 1. Research Background

Containment relations such as induced subgraphs, minors, and immersions can be extended to directed graphs. This dissertation presents new results on several such relations.

### 2. Butterfly Minors

Butterfly minors extend the minor relation to directed graphs through edge contractions that do not create new directed cycles. The author proves that the class of all semi-complete digraphs is well-quasi-ordered under this relation.

### 3. Strong Minors

Strong minors allow a strongly connected subdigraph to be contracted into a vertex. The author proves that all semi-complete digraphs are well-quasi-ordered under this relation and shows that the WQO statements fail for certain slightly larger classes.

### 4. Immersions

Immersions map vertices to vertices and edges to pairwise edge-disjoint directed paths joining the corresponding vertices. Although testing immersion is generally hard, the author proves the existence of polynomial-time algorithms for some small fixed digraphs.

### 5. Subtournaments

A set of tournaments is heroic if tournaments containing none of its members as a subtournament have bounded chromatic number. Building on previous work constructing all heroes, the author presents results on general heroic sets.

## Research Methodology

*My own analysis of the research approaches reflected in the abstract.*

- Extension of existing concepts
- Proof of mathematical properties
- Identification of the scope and limitations of results
- Exploration of tractable special cases
- Generalization of previous results

## Mathematical Concepts

*Study notes, not direct quotations from the abstract.*

| Concept | Definition |
|---|---|
| Semi-complete digraph | At least one edge between each pair of distinct vertices. |
| Butterfly minor | A containment relation allowing contraction of edges that do not yield new directed cycles. |
| Strong minor | A containment relation allowing contraction of strongly connected subdigraphs. |
| WQO | Every infinite sequence contains an earlier element below a later one in the quasi-order. |
| Immersion | A mapping of vertices to vertices and edges to pairwise edge-disjoint directed paths joining the corresponding vertices. |
| Tournament | Exactly one directed edge between each pair of distinct vertices. |
| Chromatic number | Minimum colors needed to avoid monochromatic cyclic triangles in a tournament. |
| Heroic set | A set of forbidden subtournaments whose avoidance uniformly bounds chromatic number. |

## Mathematical Notation

*The following mathematical notation is not explicitly presented in the dissertation abstract and is included for reference to help clarify the related concepts.*

- **Well-Quasi-Ordering**

  $$\forall (x_n)_{n\ge1},\ \exists i<j:\ x_i\preceq x_j$$

  Every infinite sequence in the quasi-ordered class contains a comparable pair in the indicated order.

- **Strong Connectivity**

  $$\forall u,v\in V,\quad u\leadsto v$$

  Every vertex can reach every other vertex.

- **Pairwise Edge-Disjoint Paths**

  $$E(P_i)\cap E(P_j)=\varnothing,\quad i\ne j$$

  Paths may share vertices but cannot share edges.

- **Number of Edges in a Tournament**

  $$|E|=\binom{n}{2}=\frac{n(n-1)}{2}$$

  Each unordered pair of vertices contributes exactly one directed edge.

## Willo's Insight 💬

The English wasn't the hard part. The mathematics was. I really enjoyed studying graph theory in my undergraduate discrete mathematics class, but this was on a whole different level... My brain pretty much froze when I got to immersions and heroic sets. Haha.

<p class="personal-aside"><em>By the time I reached heroic sets, my brain had already clocked out.</em></p>

Still, I think I could understand more of it given enough time (...in polynomial time, haha). For now, I'm proud that I didn't give up and read at least the abstract all the way through while thinking about the mathematical concepts along the way.

<figure class="journal-aside-photo professor-reaction">
<img src="assets/images/how-my-professor-sees-me.gif" alt="How my professor sees me" width="320">
<figcaption align="left"><em>(Sorry, Professor.)</em></figcaption>
</figure>

<hr class="journal-section-divider">

### Keywords

`Directed Graphs` `Butterfly Minors` `Strong Minors` `Immersions` `Tournaments` `WQO`

### Reference

Kim, I. (2013). *On Containment Relations in Directed Graphs.* Ph.D. dissertation, Princeton University.

[Original PDF](https://theses-dissertations.princeton.edu/server/api/core/bitstreams/1a69323d-cf58-42e6-bc54-2f9afb362f4b/content)
