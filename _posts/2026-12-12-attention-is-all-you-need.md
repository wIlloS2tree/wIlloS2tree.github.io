[![The Transformer architecture](https://arxiv.org/html/1706.03762v7/Figures/ModalNet-21.png)](https://arxiv.org/pdf/1706.03762)

<figcaption class="journal-photo-credit">Figure source: Vaswani et al. (2017), <em>Attention Is All You Need.</em></figcaption>

## Anatomy of the Abstract

![Logical structure of the seven-sentence abstract](assets/images/attention-abstract-structure.svg)

## Research Background

Conventional sequence transduction models relied on recurrent neural networks (RNNs) or convolutional neural networks (CNNs), with attention mechanisms supplementing the encoder-decoder architectures of the best-performing models.

The authors challenge this conventional approach by proposing an architecture that eliminates recurrence and convolution.

## Architectural Innovation

The primary innovation of the Transformer lies not in the invention of attention itself, but in making attention the foundation of the architecture.

This architectural redesign improves parallelizability and reduces training time while achieving superior translation performance.

## Experimental Results

The Transformer achieves 28.4 BLEU on English-to-German translation and establishes a new single-model state-of-the-art score of 41.8 BLEU on English-to-French translation, with substantially lower training costs than previous leading models.

Its successful application to English constituency parsing also demonstrates its potential beyond machine translation.

## Willo's Insight 💬

The Transformer illustrates how innovation can emerge from removing existing architectural components rather than simply adding new ones.

As I develop my mathematical and computational foundations, I would like to explore the mathematical principles behind attention mechanisms and eventually reproduce the Transformer architecture through Python implementation.

<p class="personal-aside"><em>Wow... “Attention Is All You Need.” What a title for a research paper...</em></p>

<figure class="journal-aside-photo">
<img src="assets/images/attention%21.jpeg" alt="Hand-trap warning in the Paris Métro">
<figcaption class="journal-photo-credit">A hand-trap warning in the Paris Métro: “Attention!!!”</figcaption>
</figure>

<hr class="journal-section-divider">

### Keywords

`Sequence Transduction` `Attention Mechanism` `Transformer` `Architectural Innovation` `Parallelization` `Computational Efficiency` `Generalizability`

### Reference

Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł., & Polosukhin, I. (2017). *Attention Is All You Need.*

[arXiv:1706.03762](https://arxiv.org/abs/1706.03762) · [Original PDF](https://arxiv.org/pdf/1706.03762)

### Further Reading

[The Annotated Transformer — Harvard NLP](https://nlp.seas.harvard.edu/2018/04/03/attention.html)
