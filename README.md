# Validate Store Screenshots for Bitrise

Check one locale and device folder before your upload Step. This preflight runs on your Bitrise runner and gives file-specific findings for supported targets. Run it before signing or store upload when the input screenshots are ready.

Set `screenshot_directory` to a folder such as `screenshots/en-US/iphone` and `store_target` to a supported target such as `apple-iphone-69`, `apple-mac`, or `google-phone`. Place one Step per set. Leave manual-review findings advisory or set `fail_on_review` to `true`. A failed check exits nonzero and the Step exposes file, failure, and review counts as outputs. Node.js 22 or later must be on the runner.

The validator shares the image inspection and rules used by [Validate Store Screenshots for GitHub Actions](https://github.com/MartinGryner/validate-store-screenshots). The Step bundles that implementation at release. The [browser validator](https://martingruner.com/tools/store-screenshot-validator) checks individual sets interactively. [Screen Studio Kit](https://martingruner.com/projects/screenshot-studio?utm_source=bitrise&utm_medium=integration&utm_campaign=screenshot-preflight) is an optional editor for making the images.

## Run locally

With Node.js 22 or later:

```sh
npm ci
npm run build
screenshot_directory=fixtures/passing/screenshots store_target=apple-iphone-69 bash step.sh
```

The matching failing example is in `fixtures/failing/screenshots`. The bundled program runs directly from a tagged checkout, including in Bitrise.
