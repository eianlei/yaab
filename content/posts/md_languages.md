---
title: "Markdown language support"
date: 2026-10-29
categories: 
  - "blog"
  - "instruction"
tags:
  - "markdown"
  - "languages"
coverImage: "markdown-cheat-sheet.png"
description: A quick reference to language support.
last_modified_at: 2026-12-03
---
## syntax highlighting for markdown code blocks 
Markdown code blocks start and end with triple backticks \```  at the beginning of a line. 
After the starting \``` you can specify the code language for syntax highlighting. 

Following is an example for highlighting c++ code in markdown text:

```` text
```cpp
bool getBit(int num, int i) {
    return ((num & (1<<i)) != 0);
}
```
````
Which becomes:
``` cpp
bool getBit(int num, int i) {
	return ((num & (1<<i)) != 0);
}
```
Below are more examples and the full list of languages supported.

## Python example
``` py
import asyncio
import json
from dataclasses import dataclass
from typing import Optional

@dataclass
class User:
    name: str
    age: int
    active: bool = True

    def greet(self) -> str:
        return f"Hello, {self.name}!"

# Async function with error handling
async def fetch_users(api_url: str) -> list[User]:
    try:
        print(f"Fetching users from {api_url}")
        # Simulate an asynchronous operation
        await asyncio.sleep(0.5)
        users = [
            User("Alice", 30),
            User("Bob", 25, active=False),
            User("Charlie", 35),
        ]
        return [user for user in users if user.active]

    except Exception as error:
        print(f"Failed to fetch users: {error}")
        return []
``` 

## Javascript example
``` js
// Async function with error handling
async function fetchUsers(apiUrl) {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    // useless comment
    const users = await response.json();

    return users.filter(user => user.active);
  } catch (error) {
    console.error("Failed to fetch users:", error);
    return [];
  }
}
``` 

## Full list of supported languages:

 * Cucumber ('*.feature')

 * abap ('*.abap')

 * ada ('*.adb', '*.ads', '*.ada')

 * ahk ('*.ahk', '*.ahkl')

 * apacheconf ('.htaccess', 'apache.conf', 'apache2.conf')

 * applescript ('*.applescript')

 * as ('*.as')

 * as3 ('*.as')

 * asy ('*.asy')

 * bash ('*.sh', '*.ksh', '*.bash', '*.ebuild', '*.eclass')

 * bat ('*.bat', '*.cmd')

 * befunge ('*.befunge')

 * blitzmax ('*.bmx')

 * boo ('*.boo')

 * brainfuck ('*.bf', '*.b')

 * c ('*.c', '*.h')

 * cfm ('*.cfm', '*.cfml', '*.cfc')

 * cheetah ('*.tmpl', '*.spt')

 * cl ('*.cl', '*.lisp', '*.el')

 * clojure ('*.clj', '*.cljs')

 * cmake ('*.cmake', 'CMakeLists.txt')

 * coffeescript ('*.coffee')

 * console ('*.sh-session')

 * control ('control')

 * cpp ('*.cpp', '*.hpp', '*.c++', '*.h++', '*.cc', '*.hh', '*.cxx', '*.hxx', '*.pde')

 * csharp ('*.cs')

 * css ('*.css')

 * cython ('*.pyx', '*.pxd', '*.pxi')

 * d ('*.d', '*.di')

 * delphi ('*.pas')

 * diff ('*.diff', '*.patch')

 * dpatch ('*.dpatch', '*.darcspatch')

 * duel ('*.duel', '*.jbst')

 * dylan ('*.dylan', '*.dyl')

 * erb ('*.erb')

 * erl ('*.erl-sh')

 * erlang ('*.erl', '*.hrl')

 * evoque ('*.evoque')

 * factor ('*.factor')

 * felix ('*.flx', '*.flxh')

 * fortran ('*.f', '*.f90')

 * gas ('*.s', '*.S')

 * genshi ('*.kid')

 * gitignore ('.gitignore')

 * glsl ('*.vert', '*.frag', '*.geo')

 * gnuplot ('*.plot', '*.plt')

 * go ('*.go')

 * groff ('*.(1234567)', '*.man')

 * haml ('*.haml')

 * haskell ('*.hs')

 * html ('*.html', '*.htm', '*.xhtml', '*.xslt')

 * hx ('*.hx')

 * hybris ('*.hy', '*.hyb')

 * ini ('*.ini', '*.cfg')

 * io ('*.io')

 * ioke ('*.ik')

 * irc ('*.weechatlog')

 * jade ('*.jade')

 * java ('*.java')

 * js ('*.js')

 * jsp ('*.jsp')

 * lhs ('*.lhs')

 * llvm ('*.ll')

 * logtalk ('*.lgt')

 * lua ('*.lua', '*.wlua')

 * make ('*.mak', 'Makefile', 'makefile', 'Makefile.*', 'GNUmakefile')

 * mako ('*.mao')

 * maql ('*.maql')

 * mason ('*.mhtml', '*.mc', '*.mi', 'autohandler', 'dhandler')

 * markdown ('*.md')

 * modelica ('*.mo')

 * modula2 ('*.def', '*.mod')

 * moocode ('*.moo')

 * mupad ('*.mu')

 * mxml ('*.mxml')

 * myghty ('*.myt', 'autodelegate')

 * nasm ('*.asm', '*.ASM')

 * newspeak ('*.ns2')

 * objdump ('*.objdump')

 * objectivec ('*.m')

 * objectivej ('*.j')

 * ocaml ('*.ml', '*.mli', '*.mll', '*.mly')

 * ooc ('*.ooc')

 * perl ('*.pl', '*.pm')

 * php ('*.php', '*.php(345)')

 * postscript ('*.ps', '*.eps')

 * pot ('*.pot', '*.po')

 * pov ('*.pov', '*.inc')

 * prolog ('*.prolog', '*.pro', '*.pl')

 * properties ('*.properties')

 * protobuf ('*.proto')

 * py3tb ('*.py3tb')

 * pytb ('*.pytb')

 * python ('*.py', '*.pyw', '*.sc', 'SConstruct', 'SConscript', '*.tac')

 * r ('*.R')

 * rb ('*.rb', '*.rbw', 'Rakefile', '*.rake', '*.gemspec', '*.rbx', '*.duby')

 * rconsole ('*.Rout')

 * rebol ('*.r', '*.r3')

 * redcode ('*.cw')

 * rhtml ('*.rhtml')

 * rst ('*.rst', '*.rest')

 * sass ('*.sass')

 * scala ('*.scala')

 * scaml ('*.scaml')

 * scheme ('*.scm')

 * scss ('*.scss')

 * smalltalk ('*.st')

 * smarty ('*.tpl')

 * sourceslist ('sources.list')

 * splus ('*.S', '*.R')

 * sql ('*.sql')

 * sqlite3 ('*.sqlite3-console')

 * squidconf ('squid.conf')

 * ssp ('*.ssp')

 * tcl ('*.tcl')

 * tcsh ('*.tcsh', '*.csh')

 * tex ('*.tex', '*.aux', '*.toc')

 * text ('*.txt')

 * v ('*.v', '*.sv')

 * vala ('*.vala', '*.vapi')

 * vbnet ('*.vb', '*.bas')

 * velocity ('*.vm', '*.fhtml')

 * vim ('*.vim', '.vimrc')

 * xml ('*.xml', '*.xsl', '*.rss', '*.xslt', '*.xsd', '*.wsdl')

 * xquery ('*.xqy', '*.xquery')

 * xslt ('*.xsl', '*.xslt')

 * yaml ('*.yaml', '*.yml')