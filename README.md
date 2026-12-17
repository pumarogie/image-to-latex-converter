# Image to LaTeX

Convert a photo or screenshot of a formula into LaTeX. The Next.js server forwards the image to Mathpix for recognition.

## Run locally

```sh
git clone https://github.com/pumarogie/image-to-latex-converter.git
cd image-to-latex-converter
pnpm install --frozen-lockfile
```

Set server credentials in `.env.local`.

```dotenv
MATHPIX_APP_ID=
MATHPIX_APP_KEY=
```

Run `pnpm dev` and open [localhost:3000](http://localhost:3000). Upload a clear image of a formula, select Convert and compare the result with the original before copying it. Reset the form to try another image.

Only upload content you can share with Mathpix. Requests may incur charges.
