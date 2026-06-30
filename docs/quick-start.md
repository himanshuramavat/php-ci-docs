---
id: quick-start
title: Quick Start
sidebar_label: Quick Start
sidebar_position: 2
description: Run your first php-ci build in under a minute — pull the image, install dependencies and run PHPUnit.
keywords: [php-ci, quick start, docker run, composer, phpunit, getting started php docker]
slug: /quick-start
---

# Quick Start

This page gets you from zero to a green test run in about a minute. You only need
[Docker](https://docs.docker.com/get-docker/) installed.

## 1. Pull the image

```bash
docker pull himanshuramavat/php-ci:8.3
```

## 2. Run your test suite

From the root of any PHP project (one containing a `composer.json`), mount the
working directory into the container and run Composer + PHPUnit:

```bash
docker run --rm -v "$(pwd):/app" -w /app himanshuramavat/php-ci:8.3 \
  bash -c "composer install --no-interaction --prefer-dist && ./vendor/bin/phpunit"
```

What each flag does:

- `--rm` — remove the container when the command exits.
- `-v "$(pwd):/app"` — mount your current directory at `/app` inside the container.
- `-w /app` — set `/app` as the working directory.

## 3. Drop into an interactive shell (optional)

Useful for debugging a failing pipeline locally:

```bash
docker run --rm -it -v "$(pwd):/app" -w /app himanshuramavat/php-ci:8.3 bash
```

Inside the container you have the full toolchain on `PATH`:

```bash
php --version
composer --version
./vendor/bin/phpunit --version
```

## 4. Minimal `composer.json`

If you are starting fresh, this is enough to exercise the image:

```json
{
  "name": "acme/example",
  "require-dev": {
    "phpunit/phpunit": "^11.0"
  },
  "autoload": {
    "psr-4": {"Acme\\": "src/"}
  },
  "autoload-dev": {
    "psr-4": {"Acme\\Tests\\": "tests/"}
  },
  "scripts": {
    "test": "phpunit",
    "ci": ["@test"]
  }
}
```

With a `scripts` block defined, your CI command collapses to a single, portable line:

```bash
docker run --rm -v "$(pwd):/app" -w /app himanshuramavat/php-ci:8.3 \
  bash -c "composer install --no-interaction && composer ci"
```

## Next steps

- Wire it into a pipeline: [GitHub Actions](./ci-providers/github-actions.md),
  [GitLab CI](./ci-providers/gitlab-ci.md) or
  [Bitbucket Pipelines](./ci-providers/bitbucket-pipelines.md).
- Pin and choose variants in [Installation](./installation.md).
- Test a framework: [TYPO3](./frameworks/typo3.md) ·
  [Laravel](./frameworks/laravel.md) · [Generic PHP](./frameworks/generic-php.md).
