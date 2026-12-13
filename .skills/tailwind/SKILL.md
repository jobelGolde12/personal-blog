---
name: tailwind
description: Use when writing styles.
---
- Tailwind 4: tokens live in @theme in src/index.css; there is no config file.
- Shared classes go in @layer components so utilities can override them.
- Merge conditional classes with cn() from src/utils/cn.js.