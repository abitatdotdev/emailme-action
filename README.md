# emailme GitHub Action

Send emails from your GitHub Actions workflows using the [emailme](https://esm.town/v/abitat/emailme) API.

## Inputs

| Input     | Required | Default | Description                                      |
|-----------|----------|---------|--------------------------------------------------|
| `secret`  | yes      |         | Your emailme authentication secret               |
| `subject` | yes      |         | Email subject                                    |
| `type`    | no       | `text`  | Email type: `text`, `html`, or `rich`            |
| `text`    | no       |         | Plain text body (required for `text` or `rich`)  |
| `html`    | no       |         | HTML body (required for `html` or `rich`)        |

## Usage

```yaml
- uses: abitat/emailme-action@v1
  with:
    secret: ${{ secrets.EMAILME_SECRET }}
    subject: "Deployment complete"
    type: text
    text: "Build ${{ github.sha }} deployed successfully."
```

## Publishing a new version

After making changes, rebuild the bundle and tag a release:

```bash
npm run build
git add dist/
git commit -m "v1.x.x"
git tag -a v1.x.x -m "v1.x.x"
git tag -f v1
git push origin main v1.x.x v1 --force
```

The floating `v1` tag means consumers using `@v1` automatically get the latest `v1.x` release.
