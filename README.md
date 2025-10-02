# Running TypeGPU on Windows Without a Browser

## Development

1. Write your application as usual.
2. To test it, you can use either:
- `pnpm dev`
- `pnpm run:mac`

## Building for Windows

To bundle the application for Windows:
- `pnpm build:win`

The generated bundle will be located in the `build` directory.

On Windows you unzip the bundle and look for `nw.exe`.

---

## TODO

- [x] Script to bundle the app for Windows:
  - download Windows NW.js without SDK
  - compile TypeScript to JavaScript using Vite
  - copy necessary files to nwjs
  - zip the final package
- [ ] Add a default app icon
  - on Windows it's really hard
- [ ] Sign the bundle with a certificate
  - cannot be done without paying
- [ ] extract link to executable in zip
  - additionally we need to run `cd` so that the executable can find the libraries
