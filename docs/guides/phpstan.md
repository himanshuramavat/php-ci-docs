---
id: phpstan
title: PHPStan with Docker
sidebar_label: PHPStan
sidebar_position: 1
description: Run PHPStan static analysis in CI using the php-ci Docker image — local commands and pipeline examples.
keywords: [php-ci, phpstan docker, php static analysis docker, phpstan ci, docker phpstan]
---

# PHPStan with Docker

php-ci ships with the PHP extensions and Composer tooling you need to run
[PHPStan](https://phpstan.org/) in CI. Install PHPStan as a project dev
dependency and invoke it from `./vendor/bin/phpstan`.

## Local run

```bash
docker run --rm -v "$(pwd):/app" -w /app himanshuramavat/php-ci:8.3 bash -c '
  composer install --no-interaction --prefer-dist &&
  ./vendor/bin/phpstan analyse src --memory-limit=1G
'
```

Raise `--memory-limit` for large codebases. PHPStan reads `phpstan.neon` or
`phpstan.neon.dist` from your project root automatically.

## In CI

Use the same command in any provider — swap the job syntax for yours:

- [GitHub Actions](../ci-providers/github-actions.md) — `container: image: himanshuramavat/php-ci:8.3`
- [GitLab CI](../ci-providers/gitlab-ci.md) — `image: himanshuramavat/php-ci:8.3`

Minimal GitHub Actions job:

```yaml
jobs:
  analyse:
    runs-on: ubuntu-latest
    container:
      image: himanshuramavat/php-ci:8.3
    steps:
      - uses: actions/checkout@v4
      - run: composer install --no-interaction --prefer-dist
      - run: ./vendor/bin/phpstan analyse src --memory-limit=1G
```

## Tips

- Pin PHPStan in `composer.json` so CI and local runs use the same version.
- Combine with PHPUnit in a single `composer ci` script — see
  [Generic PHP](../frameworks/generic-php.md).
- If analysis fails with missing extensions, check
  [PHP Extensions](../reference/php-extensions.md).
