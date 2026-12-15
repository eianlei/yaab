---
title: "Markdown Mermaid Diagrams"
date: 2026-10-29
categories: 
  - "blog"
  - "instruction"
tags:
  - "markdown"
  - "mermaid"
coverImage: "markdown-cheat-sheet.png"
description: A quick reference to the Markdown Mermaid diagrams.
last_modified_at: 2026-10-29
---
## Examples
Here are some example Mermaid diagrams that can be rendered from Markdown.

This site is using `rehypeMermaid` renderer for Astro. It renders the diagrams at build phase to SVG.

### Flowchart

```mermaid
---
config:
  look: handDrawn
  theme: neutral
---
flowchart LR
    A[Markdown] --> B[Astro build]
    B --> C[Static HTML]
    C --> D[Web browser]
```
### Sequence Diagram 

```mermaid
sequenceDiagram
    participant dotcom
    participant iframe
    participant viewscreen
    dotcom->>iframe: loads html w/ iframe url
    iframe->>viewscreen: request template
    viewscreen->>iframe: html & javascript
    iframe->>dotcom: iframe ready
    dotcom->>iframe: set mermaid data on iframe
    iframe->>iframe: render mermaid
```

### erDiagram
```mermaid
erDiagram
          CUSTOMER }|..|{ DELIVERY-ADDRESS : has
          CUSTOMER ||--o{ ORDER : places
          CUSTOMER ||--o{ INVOICE : "liable for"
          DELIVERY-ADDRESS ||--o{ ORDER : receives
          INVOICE ||--|{ ORDER : covers
          ORDER ||--|{ ORDER-ITEM : includes
          PRODUCT-CATEGORY ||--|{ PRODUCT : contains
          PRODUCT ||--o{ ORDER-ITEM : "ordered in"
```

### Class Diagram
```mermaid
classDiagram
    note "From Duck till Zebra"
    Animal <|-- Duck
    note for Duck "can fly<br>can swim<br>can dive<br>can help in debugging"
    Animal <|-- Fish
    Animal <|-- Zebra
    Animal : +int age
    Animal : +String gender
    Animal: +isMammal()
    Animal: +mate()
    class Duck{
        +String beakColor
        +swim()
        +quack()
    }
    class Fish{
        -int sizeInFeet
        -canEat()
    }
    class Zebra{
        +bool is_wild
        +run()
    }
```

### State Diagram v2
```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Submitted : submit
  state Review {
    [*] --> Screening
    Screening --> Decision
  }
  Submitted --> Review
  Review --> Published : approved
  Review --> Draft : rejected
  Published --> [*]
```