# Vite-Plus Node Wrapper Bug Report

## Issue
Node wrapper hangs indefinitely when HOME environment variable is overridden.

## Reproduction

```bash
# Create a test home directory without vite-plus config
mkdir -p /tmp/test-home

# This hangs indefinitely (100% CPU, must kill -9)
HOME=/tmp/test-home ~/.vite-plus/bin/node -e "console.log('hello')"
# or
HOME=/tmp/test-home node -e "console.log('hello')"

# This works fine
HOME=/tmp/test-home ~/.vite-plus/js_runtime/node/24.14.0/bin/node -e "console.log('hello')"
```

## Expected
Node process should run or exit with error.

## Actual
Process hangs with no output, continuously consuming CPU (observed ~77-100% CPU usage over time).

## Environment
- OS: macOS Darwin arm64
- Vite-plus: 0.1.14
- Node: 24.14.0

## Notes
The wrapper binary (`~/.vite-plus/bin/node`) is affected, but the actual Node.js binary (`~/.vite-plus/js_runtime/node/24.14.0/bin/node`) works correctly.
