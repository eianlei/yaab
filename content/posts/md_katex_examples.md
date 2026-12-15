---
title: "KaTeX Examples"
date: 2026-10-29
categories: 
  - "blog"
  - "instruction"
tags:
  - "markdown"
  - "katex"
coverImage: "markdown-cheat-sheet.png"
description: A quick reference to the Katex math support.
last_modified_at: 2026-10-29
---
# Katex
KaTeX math in markdown lets you write beautiful equations using a LaTeX-based syntax that renders directly alongside your text. Instead of creating equations in a separate tool and pasting screenshots into your document, you type the math inline as `$E = mc^2$` so $E = mc^2$ becomes a properly rendered equation. For display equations that stand alone on their own line, you wrap them in double dollar signs: 
```katex
$$
\int_0^\infty e^{-x} dx = 1
$$ 
```
to show:
$$
\int_0^\infty e^{-x} dx = 1
$$ 

KaTeX (pronounced "KA-tech") is the rendering engine that makes this work, and it has become the standard for math in markdown across platforms. VScode can produce live preview while editing.

More info: https://unmarkdown.com/blog/katex-math-markdown

In a markdown context, KaTeX integrates through two processing steps:

1. A markdown parser (like remark-math used here) identifies math delimiters ($...$ for inline, $$...$$ for display) and marks them as math nodes
2. A rendering plugin (like rehype-katex used here) takes those math nodes and converts them to KaTeX HTML output.

Astro renders the formulas as HTML during pnpm run build, so no math JavaScript is required in the published site. 

## Examples
The area of a circle is $A = \pi r^2$.

The quadratic formula is $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ where $a \neq 0$.

## Fractions
| Katex | rendered | Description |
| --- | --- | --- |
| `$\frac{a}{b}$` |  $\frac{a}{b}$ | Simple fraction |
| `$\frac{x^2 + 1}{x - 1}$` | $\frac{x^2 + 1}{x - 1}$ | Polynomial fraction |
| `$\cfrac{1}{1+\cfrac{1}{2}}$`| $\cfrac{1}{1+\cfrac{1}{2}}$ | Continued fraction |

## Integrals

| Katex | rendered | Description |
| --- | --- | ---: |
| `$\int_0^1 x^2 \, dx$` | $\int_0^1 x^2 \, dx$ | Definite integral |
| `$\int_{-\infty}^{\infty} e^{-x^2} \, dx$` | $\int_{-\infty}^{\infty} e^{-x^2} \, dx$ | Gaussian integral |
| `$\iint_D f(x,y) \, dx \, dy$` | $\iint_D f(x,y) \, dx \, dy$ | Double integral |
| `$\oint_C \mathbf{F} \cdot d\mathbf{r}$` | $\oint_C \mathbf{F} \cdot d\mathbf{r}$ | Line integral |

## Matrices
### Round brackets
`$\begin{pmatrix} a & b \\ c & d \end{pmatrix}$`   
$\begin{pmatrix} a & b \\ c & d \end{pmatrix}$

### Square brackets
`$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$`  
$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$  

### Determinant
`$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$`  
$\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$ 

