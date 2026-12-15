[![트랜스포머 구조](https://arxiv.org/html/1706.03762v7/Figures/ModalNet-21.png)](https://arxiv.org/pdf/1706.03762)

<figcaption class="journal-photo-credit">그림 출처: Vaswani et al. (2017), <em>Attention Is All You Need.</em></figcaption>

## 초록의 구조

![일곱 문장으로 된 초록의 논리 구조](assets/images/attention-abstract-structure.ko.svg)

## 연구 배경

기존 시퀀스 변환 모형은 순환신경망(RNN) 또는 합성곱신경망(CNN)에 의존했으며, 최고 성능의 모형에서는 어텐션 메커니즘이 인코더-디코더 구조를 보완했습니다.

저자들은 순환과 합성곱을 제거한 구조를 제안하며 이러한 기존 접근에 도전합니다.

## 구조적 혁신

트랜스포머의 핵심 혁신은 어텐션 자체의 발명이 아니라 어텐션을 구조의 토대로 삼았다는 데 있습니다.

이러한 구조 재설계는 병렬 처리 가능성을 높이고 학습 시간을 줄이면서도 더 높은 번역 성능을 달성합니다.

## 실험 결과

트랜스포머는 영어-독일어 번역에서 BLEU 28.4를 달성하고 영어-프랑스어 번역에서 단일 모형 기준 새로운 최고 성능인 BLEU 41.8을 기록했으며, 학습 비용은 이전의 선도적 모형보다 상당히 낮습니다.

영어 구문 구조 분석에 성공적으로 적용된 점은 기계번역을 넘어서는 가능성도 보여줍니다.

## 윌로의 생각 💬

트랜스포머는 새로운 구성요소를 단순히 추가하는 대신 기존 구조의 요소를 제거함으로써도 혁신이 나올 수 있음을 보여줍니다.

수학과 컴퓨팅의 기초를 다지면서 어텐션 메커니즘의 수학적 원리를 탐구하고, 궁극적으로 Python 구현을 통해 트랜스포머 구조를 재현해 보고 싶습니다.

<p class="personal-aside"><em>와... 어떻게 논문 제목을 이렇게 지을 수가 있지 ;;; Attention is All You Need ... 와우. ㅎㅎ</em></p>

<figure class="journal-aside-photo">
<img src="assets/images/attention%21.jpeg" alt="파리 메트로의 손끼임 주의문구">
<figcaption class="journal-photo-credit">파리 메트로에서 손끼임 주의문구 아떵시옹!!!</figcaption>
</figure>

<hr class="journal-section-divider">

### 키워드

`Sequence Transduction` `Attention Mechanism` `Transformer` `Architectural Innovation` `Parallelization` `Computational Efficiency` `Generalizability`

### 참고문헌

Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł., & Polosukhin, I. (2017). *Attention Is All You Need.*

[arXiv:1706.03762](https://arxiv.org/abs/1706.03762) · [원문 PDF](https://arxiv.org/pdf/1706.03762)

### 추가 읽을거리

[The Annotated Transformer — Harvard NLP](https://nlp.seas.harvard.edu/2018/04/03/attention.html)
