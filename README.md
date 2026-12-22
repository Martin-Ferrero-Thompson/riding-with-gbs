# riding-with-gbs

With Node 24, run `npm ci`, then `npm run dev`. Run `npm run build` to generate the static site in dist/.

Cross-site links default to local ports 4321 (campaign) and 4322 (blog). Set PUBLIC_BLOG_URL and PUBLIC_CAMPAIGN_URL when building for another host. This site contains draft copy and illustrative imagery.

## GitHub Pages

Run the GitHub Pages workflow manually to build a review artifact. After content approval, select GitHub Actions in Settings → Pages, then run the workflow on the default branch with **Publish the reviewed site** checked. Cross-site links remain disabled when published. Set PUBLIC_ENABLE_CROSS_LINKS=true in the build environment to activate them after review. PAGES_BASE sets the repository path for project-site builds.
