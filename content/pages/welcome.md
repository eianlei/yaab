---
title: "Welcome to the YAAB sample blog"
date: 2026-12-15
---

:sun_with_face: **Welcome to the sample YAAB blog**

This is a sample welcome page for the YAAB `(Yet Another Astro Blogger)` blogger platform.   


## YAAB technology
Blog like WordPress. Publish like Astro.

YAAB is an open-source, self-hosted, Markdown-first blogging platform built with Astro. Intended to replace WordPress.

YAAB uses a presentation style that was inspired by the WordPress Hestia theme.

YAAB combines the familiar content management experience of WordPress with the simplicity, portability, and performance of Astro-generated static websites. 

Built with 
- [Astro 7](https://astro.build/), a TypeScript framework for generating static HTML from Markdown
- [Vue 3](https://vuejs.org/) islands for interactive UI, and 
- [Tailwind CSS 4](https://tailwindcss.com/) for styling. 
- using pnpm Node package manager

## "Theme" inspided by Hestia
The "Theme" - or the way posts and pages are presented - is inspired by the WordPress [Hestia](https://themeisle.com/themes/hestia/) theme.
- by default the blog POSTS are presented on the front page as infinelty scollable list of cards, which can be clicked to view the entire post
- On top there is a menu to select PAGES or a search
- On right side there is a sidebar for searching content by free word search, or by years, categories or tags
- a top banner shows a hero image of the currently shown post or page 

In this Astro application the theme is hard coded into the `src/` source code files.

## Blog content
Content lives in Markdown under `content/`; the build outputs a fully static site in `dist/`. 

Under `content/`, there are two subdirectories:
- `posts/`
- `pages/`

## Where to host
As Astro outputs totally static HTML, CSS and JS. It can be served on many platforms.

This demo site runs on a cloud VPS server, currently a [Hetzner Cloud VPS](https://www.hetzner.com/cloud/) located in Finland.
