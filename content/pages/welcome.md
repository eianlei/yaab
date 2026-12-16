---
title: "Welcome to the YAAB sample blog"
date: 2026-12-15
---

:sun_with_face: **Welcome to the sample YAAB blog**

This is a sample welcome page for the YAAB `(Yet Another Astro Blogger)` blogger platform.   

The source code for this site is located in github at: https://github.com/eianlei/yaab. You can fork this and use it as a template or starting point to create your own blog similar to this.

Read the README at github repo to get started.

## Why YAAB?
Blog like WordPress. Publish like Astro.

YAAB is an open-source, self-hosted, Markdown-first blogging platform built with Astro. Intended to replace WordPress.

YAAB uses a presentation style that was inspired by the WordPress Hestia theme.

YAAB combines the familiar content management experience of WordPress with the simplicity, portability, and performance of Astro-generated static websites. 

## YAAB technology
YAAB is built with 
- [Astro 7](https://astro.build/), a TypeScript framework for generating static HTML from Markdown
- [Vue 3](https://vuejs.org/) islands for interactive UI, and 
- [Tailwind CSS 4](https://tailwindcss.com/) for styling. 
- using pnpm Node package manager

In addition to basic markdown, some extensions are supported:
- Mermaid diagrams
- KaTex mathematical formulas

## "Theme" inspired by Hestia

The "Theme" - or the way posts and pages are presented - is inspired by the WordPress [Hestia](https://themeisle.com/themes/hestia/) theme.

- by default the blog POSTS are presented on the front page as infinitely scrollable list of cards, which can be clicked to view the entire post
- On top there is a menu to select PAGES or a search function
- On right side there is a sidebar for searching content by free word search, or by years, categories or tags
- a top banner shows a hero image of the currently shown post or page 

In this Astro application the theme is hard coded into the `src/` source code files.

## Blog content
Content lives in Markdown under `content/`; the build outputs a fully static site in `dist/`. 

Under `content/`, there are two subdirectories:
- `posts/`, any markdown document here will automatically be considered a blog post and will appear in the list of blog articles in the front page in descending order of publication, and can be browsed by year, category or tag. 
- `pages/`, any markdown document here must be accessed via the top menu, or be linked from another page or post

Under these subdirectories are `/images/` that can be referenced from the markdown documents. Images can be clicked to be shown in a lightbox.

## Example posts
Some example posts are included which provide information about how to write Markdown and many other supporting topics to get started with YAAB.

## Where to host
As Astro outputs totally static HTML, CSS and JS, the content can be served on many different platforms.

This demo site runs on a cloud VPS server, currently a [Hetzner Cloud VPS](https://www.hetzner.com/cloud/) located in Finland.
