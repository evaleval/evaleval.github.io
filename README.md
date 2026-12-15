# EvalEval Website
Welcome to the EvalEval Website repository! This is the official website for EvalEval. It serves as a platform for sharing insights, research, and discussions related to evaluation methodologies and related topics.

## Contributing Blog Posts
We welcome contributions from the community!

To pitch a blog post idea, please fill out this form:

👉 [Submit a Blog Idea](https://docs.google.com/forms/d/e/1FAIpQLSeEDHUk2Sx93ffNRqhAjAzeNvlyB98QKOhNr1r96jaXLFdZOQ/viewform)

## 🔧 Updating / Editing the Website
Below are the key folders and files to modify when updating the website:

### `_data/team.yml`
Contains team member info. Entries are listed alphabetically by last name except for hosts.
Sorting is done manually within the yaml file to reduce rendering time in Liquid.

### `_posts/`
Contains blog posts. Templates follow standard Jekyll post structure. 
Duplicate `_posts/2000-01-01-blog-template.md`, rename it, and update its front matter and content. Set `published: false` to share an unlisted preview. After deployment, anyone with the normal post URL can read it. The homepage, blog index, feed, and sitemap omit previews, and the page asks search engines to skip indexing it.

To list the post, remove `published: false` or set `published: true`. A future-dated post stays unlisted until the first build on or after its publication date, using the same URL throughout.

### `_projects/`
The Research menu, homepage, and `/research/` list entries with `research: true` in ascending `order`. Copy `_projects/evaluation-prediction.md` for a new research page. Set its permalink, summary, illustration (the filename without `.svg` in `assets/img/mascots/`), paper and resource links, and citation.

Older URLs in `projects/` redirect to the corresponding research pages, including links to specific sections. Other legacy pages remain accessible at their original URLs.

### `_resources/`
Hosts resource templates (e.g., guides, tutorials).
This section is currently commented out from the navigation bar but can be re-enabled once content is available.

## Navigation Notes
The `/resources` section has been removed from the site’s navigation bar for now in `_includes/navigation.html`, as we don’t yet have content to show. Once we have tutorials or downloadable templates, it can be easily re-added.

## Best Practices
When adding images, use .webp format for better performance and faster load times.
