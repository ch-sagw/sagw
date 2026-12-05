# Purpose

This folder contains the originals of all images which are used in Storybook stories.

The stories do not load the images from this folder. They load them from the CDN (Gumlet, in front of the Vercel Blob storage `sagw-blob-local`), so that the visual tests cover the CDN as well. The files in this folder are the backup of what is stored there.

Since these files are only used in Storybook, they are not seen as "in use" by the assets cleanup job. As long as they were stored like any other upload (top level of the blob storage, with an entry in the `images` collection of a local db), running the assets cleanup job locally deleted them, and the visual tests failed because the images could not be loaded anymore.

# Where the images are stored

- Blob storage: `sagw-blob-local`
- Folder: `storybook-fixtures/`
- Url: `https://sagw-localhost.gumlet.io/storybook-fixtures/<filename>`

The files in this folder are not uploaded through Payload, so there is no entry in the `images` collection pointing to them. That is why neither the assets cleanup job nor deleting an image in the admin panel can remove them. Deleting them manually in the Vercel dashboard is still possible.

The base url is defined once, as `storybookFixturesUrl` in `src/components/blocks/helpers/imagesData.ts`.

# If the visual tests fail because an image can not be loaded

The test runs into a timeout while waiting for the images (`page.waitForFunction`), and the image request returns `404 Blob not found`.

1. Open the blob storage `sagw-blob-local` in the Vercel dashboard.
2. Upload the missing file from this folder into the folder `storybook-fixtures/`. The filename must stay exactly the same (no random suffix).
3. Wait 15 minutes before running the tests again. The CDN caches the 404 response that long.

Always upload the file from this folder. The screenshots only match if the image is identical to the original.

# Adding a new image

1. Add the original to this folder.
2. Upload it into the folder `storybook-fixtures/` of the blob storage `sagw-blob-local`, with the same filename.
3. Reference it in the story with `storybookFixturesUrl`:

```ts
url: `${storybookFixturesUrl}/my-image.jpg`,
```

Do not upload images for stories through the Payload admin panel, and do not reference images of the local db in stories. Those are deleted by the assets cleanup job.
