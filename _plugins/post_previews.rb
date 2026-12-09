# frozen_string_literal: true

require "set"

module EvalEval
  class PostPreviews < Jekyll::Generator
    def generate(site)
      listed_paths = site.posts.docs.map(&:path).to_set
      reader = Jekyll::PostReader.new(site)
      reader.read_content("", "_posts", Jekyll::Document::DATE_FILENAME_MATCHER).each do |post|
        next if listed_paths.include?(post.path)

        post.read
        next if site.publisher.publish?(post)

        # Render the post at its eventual permalink without adding it to site.posts.
        dir = File.dirname(post.relative_path)
        preview = Jekyll::PageWithoutAFile.new(site, site.source, dir, File.basename(post.path))
        preview.content = post.content
        preview.data = post.data.merge("permalink" => post.url, "post_preview" => true, "sitemap" => false)
        site.pages << preview
      end
    end
  end
end
