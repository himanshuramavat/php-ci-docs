---
id: github-actions
title: GitHub Actions
sidebar_label: GitHub Actions
sidebar_position: 1
description: Use php-ci as a container in GitHub Actions — basic, matrix and cached workflows.
keywords: [php-ci, github actions, workflow, container, matrix, composer cache, phpunit github actions docker, php workflow github]
---

# GitHub Actions

php-ci is designed to run as the `container` for a GitHub Actions job. Because the
PHP toolchain is already inside the image, you skip the `shivammathur/setup-php`
step entirely — `checkout`, `composer install`, test.

## Minimal workflow

Create `.github/workflows/ci.yml`:

```yaml
name: CI
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    container:
      image: himanshuramavat/php-ci:8.3
    steps:
      - uses: actions/checkout@v4
      - run: composer install --no-interaction --no-progress --prefer-dist
      - run: ./vendor/bin/phpunit
```

## Test matrix {#test-matrix}

Validate across every supported PHP line by templating the image tag from the
matrix value:

```yaml
name: CI
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        php: ['8.1', '8.2', '8.3', '8.4']
    container:
      image: himanshuramavat/php-ci:${{ matrix.php }}
    name: PHP ${{ matrix.php }}
    steps:
      - uses: actions/checkout@v4
      - run: composer update --no-interaction --no-progress --prefer-dist
      - run: ./vendor/bin/phpunit
```

## Cache Composer dependencies {#cache-composer-dependencies}

Speed up installs by caching Composer's global cache directory between runs:

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    container:
      image: himanshuramavat/php-ci:8.3
    steps:
      - uses: actions/checkout@v4
      - name: Cache Composer packages
        uses: actions/cache@v4
        with:
          path: /tmp/composer-cache
          key: composer-${{ hashFiles('**/composer.lock') }}
          restore-keys: composer-
      - run: composer install --no-interaction --no-progress --prefer-dist
        env:
          COMPOSER_CACHE_DIR: /tmp/composer-cache
      - run: ./vendor/bin/phpunit
```

## With a database service

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    container:
      image: himanshuramavat/php-ci:8.3
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: secret
          POSTGRES_DB: app_test
        options: >-
          --health-cmd pg_isready --health-interval 10s
          --health-timeout 5s --health-retries 5
    env:
      DB_HOST: postgres
      DB_DATABASE: app_test
      DB_USERNAME: postgres
      DB_PASSWORD: secret
    steps:
      - uses: actions/checkout@v4
      - run: composer install --no-interaction --no-progress
      - run: ./vendor/bin/phpunit
```

:::tip Service hostnames
When a job runs inside a `container`, service containers are reachable by their
service name (`postgres`, `mysql`) rather than `127.0.0.1`. Set your `DB_HOST`
accordingly.
:::

## Using the GitHub Container Registry

The image is mirrored to GHCR, which avoids Docker Hub rate limits for GitHub
runners. Reference it the same way:

```yaml
    container:
      image: ghcr.io/himanshuramavat/php-ci:8.3
```

## Full project example

A deploy-ready CI file combining lint, analyse and test:

```yaml
name: CI
on: [push, pull_request]

jobs:
  quality:
    runs-on: ubuntu-latest
    container:
      image: himanshuramavat/php-ci:8.3
    steps:
      - uses: actions/checkout@v4
      - run: composer install --no-interaction --no-progress --prefer-dist
      - name: Coding standard
        run: ./vendor/bin/phpcs --standard=PSR12 src
      - name: Static analysis
        run: ./vendor/bin/phpstan analyse src --level=6
      - name: Tests
        run: ./vendor/bin/phpunit --coverage-text
```

## Deploy jobs (`8.4-deploy`)

Keep test jobs on the default image. Use the
[deploy variant](../reference/deploy-variant.md) only when rsync or SSH is needed:

```yaml
  deploy:
    if: startsWith(github.ref, 'refs/tags/v')
    runs-on: ubuntu-latest
    container:
      image: ghcr.io/himanshuramavat/php-ci:8.4-deploy
    steps:
      - uses: actions/checkout@v4
      - run: composer install --no-dev --prefer-dist --optimize-autoloader
      - run: rsync -avz --delete -e ssh ./public/ "${DEPLOY_USER}@${DEPLOY_HOST}:/var/www/html/public/"
```
