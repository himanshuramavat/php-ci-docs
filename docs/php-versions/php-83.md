---
id: php-83
title: PHP 8.3
sidebar_label: PHP 8.3
sidebar_position: 3
description: php-ci image tag, support status and usage notes for PHP 8.3 — the current default.
keywords: [php-ci, php 8.3, docker tag, typed constants, json validate, docker php 8.3]
---

# PHP 8.3

PHP 8.3 brought typed class constants, the `#[\Override]` attribute, a dedicated
`json_validate()` function and a deep-clone friendly `readonly` story. This is the
**current default** for many projects. (Note: `:latest` is a moving alias and
tracks the highest published PHP line.)

## Image tag

```bash
docker pull himanshuramavat/php-ci:8.3
```

| Property | Value |
| --- | --- |
| Image tag | `himanshuramavat/php-ci:8.3` |
| PHP branch | 8.3.x |
| Status | **Active — recommended** |

:::tip Recommended default
8.3 has full active support and broad framework compatibility. Use it for new
projects unless you have a specific reason to be on 8.4.
:::

## Run the suite

```bash
docker run --rm -v "$(pwd):/app" -w /app himanshuramavat/php-ci:8.3 \
  bash -c "composer install --no-interaction && ./vendor/bin/phpunit"
```

## Language features available

- Typed class constants (`const string VERSION = '1.0';`)
- `#[\Override]` attribute to assert a method overrides a parent
- `json_validate()` — validate JSON without decoding it
- Dynamic class constant fetch (`Foo::{$name}`)
- Re-architected `readonly` cloning semantics

## Why it's the default

- Long active-support runway.
- Validated against current TYPO3 and Laravel LTS releases.

See [TYPO3](../frameworks/typo3.md) and [Laravel](../frameworks/laravel.md) for
framework-specific recipes built on this tag.
