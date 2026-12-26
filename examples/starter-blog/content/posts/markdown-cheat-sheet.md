---
title: "Markdown Cheat Sheet"
date: 2026-10-29
categories: 
  - "blog"
  - "instruction"
tags:
  - "markdown"
  - "cheat"
coverImage: "markdown-cheat-sheet.png"
description: A quick reference to the Markdown syntax.
last_modified_at: 2026-10-29
---
Source: [cheat-sheet.md at mattcone github repo](https://github.com/mattcone/markdown-guide/blob/master/cheat-sheet.md)

## Overview

This Markdown cheat sheet provides a quick overview of all the Markdown syntax elements. It can't cover every edge case, so if you need more information about any of these elements, refer to the reference guides for [basic syntax](/posts/md_basic_syntax/) and [extended syntax](/extended-syntax/).

## Basic Syntax

These are the elements outlined in John Gruber's original design document. All Markdown applications support these elements.

| Element | Markdown Syntax | example |
| --- | --- | --- |
| [Heading](/basic-syntax/#headings) | `# H1`<br>`## H2`<br>`### H3` | <span style="font-size: 2em; font-weight: 500;">H1</span><br><span style="font-size: 1.5em; font-weight: 300;">H2</span>|
| [Bold](/basic-syntax/#bold) | `**bold text**` | **bold** |
| [Italic](/basic-syntax/#italic) | `*italicized text*` | *italic* |
| [Blockquote](/basic-syntax/#blockquotes-1) | `> blockquote` | below |
| [Ordered List](/basic-syntax/#ordered-lists) | `1. First item`<br>`2. Second item`<br>`3. Third item` | below |
| [Unordered List](/basic-syntax/#unordered-lists) | `- First item`<br>`- Second item`<br>`- Third item` |  below |
| [Code](/basic-syntax/#code) | `` `code` `` | `below` |
| [Horizontal Rule](/basic-syntax/#horizontal-rules) | `---` |  below |
| [Link](/basic-syntax/#links) | `[title](https://www.example.com)` |  below |
| [Image](/basic-syntax/#images-1) | `![alt text](image.jpg)` |  below |

## Links for YAAB content
 | target      | markdown example | actual link |
 | ----------- | ----------- | ---------- |
 | YAAB post   | `[md_basic_syntax.md](/posts/md_basic_syntax/)`| [md_basic_syntax.md](/posts/md_basic_syntax/) |
 | YAAB page   | `[welcome.md](/pages/welcome/)`| [welcome.md](/pages/welcome/) |
 | YAAB image | `![](images/IMG_0442.JPG)` | ![](images/IMG_0442.JPG) |

 

## Extended Syntax

These elements extend the basic syntax by adding additional features. Not all Markdown applications support these elements.

| Element | Markdown Syntax |
| --- | --- |
| [Table](/extended-syntax/#tables) | `\| Syntax \| Description \|`<br>`\| ----------- \| ----------- \|`<br>`\| Header \| Title \|`<br>`\| Paragraph \| Text \|` |
| [Fenced Code Block](/extended-syntax/#fenced-code-blocks) | <code>```</code><br>`{`<br>`  "firstName": "John",`<br>`  "lastName": "Smith",`<br>`  "age": 25`<br>`}`<br><code>```</code> |
| [Footnote](/extended-syntax/#footnotes) | `Here's a sentence with a footnote. [^1]`<br><br>`[^1]: This is the footnote.` |
| [Heading ID](/extended-syntax/#heading-ids) | `### My Great Heading {#custom-id}` |
| [Definition List](/extended-syntax/#definition-lists) | `term`<br>`: definition` |
| [Strikethrough](/extended-syntax/#strikethrough) | `~~The world is flat.~~` |
| [Task List](/extended-syntax/#task-lists) | `- [x] Write the press release`<br>`- [ ] Update the website`<br>`- [ ] Contact the media` |
| [Emoji](/extended-syntax/#emoji)<br>(see also [Copying and Pasting Emoji](/extended-syntax/#copying-and-pasting-emoji)) | `That is so funny! :joy:` |
| [Highlight](/extended-syntax/#highlight) | `I need to highlight these ==very important words==.` |
| [Subscript](/extended-syntax/#subscript) | `H~2~O` |
| [Superscript](/extended-syntax/#superscript) | `X^2^` |

## Downloads

You can <a href="/assets/markdown-cheat-sheet.md" download="markdown-cheat-sheet.md">download this cheat sheet as a Markdown file</a> for use in your Markdown application.


