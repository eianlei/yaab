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

| Element | Markdown Syntax |
| --- | --- |
| [Heading](/basic-syntax/#headings) | `# H1`<br>`## H2`<br>`### H3` |
| [Bold](/basic-syntax/#bold) | `**bold text**` |
| [Italic](/basic-syntax/#italic) | `*italicized text*` |
| [Blockquote](/basic-syntax/#blockquotes-1) | `> blockquote` |
| [Ordered List](/basic-syntax/#ordered-lists) | `1. First item`<br>`2. Second item`<br>`3. Third item` |
| [Unordered List](/basic-syntax/#unordered-lists) | `- First item`<br>`- Second item`<br>`- Third item` |
| [Code](/basic-syntax/#code) | `` `code` `` |
| [Horizontal Rule](/basic-syntax/#horizontal-rules) | `---` |
| [Link](/basic-syntax/#links) | `[title](https://www.example.com)` |
| [Image](/basic-syntax/#images-1) | `![alt text](image.jpg)` |

## Links for YAAB content
 | target      | markdown example | actual link |
 | ----------- | ----------- | ---------- |
 | YAAB post   | `[md_basic_syntax.md](/posts/md_basic_syntax/)`| [md_basic_syntax.md](/posts/md_basic_syntax/) |
 | YAAB page   | `[welcome.md](/pages/welcome/)`| [welcome.md](/pages/welcome/) |
 | YAAB image | `![](images/IMG_0442.JPG)` | ![](images/IMG_0442.JPG) |

 

## Extended Syntax

These elements extend the basic syntax by adding additional features. Not all Markdown applications support these elements.

<table class="table table-bordered">
  <thead class="thead-light">
    <tr>
      <th>Element</th>
      <th>Markdown Syntax</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="/extended-syntax/#tables">Table</a></td>
      <td><code>
          | Syntax      | Description |<br>
          | ----------- | ----------- |<br>
          | Header      | Title       |<br>
          | Paragraph   | Text        |
      </code></td>
    </tr>
    <tr>
      <td><a href="/extended-syntax/#fenced-code-blocks">Fenced Code Block</a></td>
      <td><code>```<br>
      {<br>
      &nbsp;&nbsp;"firstName": "John",<br>
      &nbsp;&nbsp;"lastName": "Smith",<br>
      &nbsp;&nbsp;"age": 25<br>
      }<br>
      ```
      </code></td>
    </tr>
    <tr>
      <td><a href="/extended-syntax/#footnotes">Footnote</a></td>
      <td><code>
        Here's a sentence with a footnote. [^1]<br><br>
        [^1]: This is the footnote.
      </code></td>
    </tr>
    <tr>
      <td><a href="/extended-syntax/#heading-ids">Heading ID</a></td>
      <td><code>### My Great Heading {#custom-id}</code></td>
    </tr>
    <tr>
      <td><a href="/extended-syntax/#definition-lists">Definition List</a></td>
      <td><code>
        term<br>
        : definition
      </code></td>
    </tr>
    <tr>
      <td><a href="/extended-syntax/#strikethrough">Strikethrough</a></td>
      <td><code>~~The world is flat.~~</code></td>
    </tr>
    <tr>
      <td><a href="/extended-syntax/#task-lists">Task List</a></td>
      <td><code>
        - [x] Write the press release<br>
        - [ ] Update the website<br>
        - [ ] Contact the media
      </code></td>
    </tr>
    <tr>
      <td><a href="/extended-syntax/#emoji">Emoji</a><br>(see also <a href="/extended-syntax/#copying-and-pasting-emoji">Copying and Pasting Emoji</a>)</td>
      <td><code>
        That is so funny! :joy:
      </code></td>
    </tr>
    <tr>
      <td><a href="/extended-syntax/#highlight">Highlight</a></td>
      <td><code>
        I need to highlight these ==very important words==.
      </code></td>
    </tr>
    <tr>
      <td><a href="/extended-syntax/#subscript">Subscript</a></td>
      <td><code>
        H~2~O
      </code></td>
    </tr>
    <tr>
      <td><a href="/extended-syntax/#superscript">Superscript</a></td>
      <td><code>
        X^2^
      </code></td>
    </tr>
  </tbody>
</table>

## Downloads

You can <a href="/assets/markdown-cheat-sheet.md" download="markdown-cheat-sheet.md">download this cheat sheet as a Markdown file</a> for use in your Markdown application.


