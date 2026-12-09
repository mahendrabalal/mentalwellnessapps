import {
  defineArrayMember,
  defineField,
  defineType,
  SlugValidationContext,
  type SlugValue,
} from "sanity";

const slugIsUnique = (
  value: SlugValue | undefined,
  context: SlugValidationContext
) => {
  const slug = value?.current?.trim();
  if (!slug) {
    return true;
  }

  const { document, getClient } = context;
  const id = document?._id?.replace(/^drafts\./, "");
  const client = getClient({ apiVersion: "2023-10-25" });
  const params = {
    slug,
    draftId: id ? `drafts.${id}` : undefined,
    publishedId: id,
  };
  return client
    .fetch<string | null>(
      `*[_type == "article" && slug.current == $slug && !(_id in [$draftId, $publishedId])][0]._id`,
      params
    )
    .then((existing) => (existing ? "Slug already in use" : true));
};

export default defineType({
  name: "article",
  title: "Article",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      validation: (rule) => rule.required().min(8).max(120),
    }),
    defineField({
      name: "slug",
      type: "slug",
      title: "Slug",
      options: {
        source: "title",
        slugify: (input: string) =>
          input
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, "")
            .replace(/\s+/g, "-")
            .slice(0, 96),
      },
      validation: (rule) =>
        rule
          .required()
          .custom((value, context) =>
            slugIsUnique(value, context as SlugValidationContext)
          ),
    }),
    defineField({
      name: "excerpt",
      type: "text",
      title: "Summary",
      rows: 3,
      validation: (rule) => rule.required().min(40).max(220),
    }),
    defineField({
      name: "authorName",
      type: "string",
      title: "Author",
      description: "Name of the person who wrote the article. Leave blank to use the Editorial Team byline.",
    }),
    defineField({
      name: "clinicalReviewer",
      type: "string",
      title: "Clinical reviewer (optional)",
      description: "Only name a licensed clinician who reviewed this article; include their credentials.",
    }),
    defineField({
      name: "body",
      type: "array",
      title: "Body Content",
      of: [
        defineArrayMember({
          type: "block",
          marks: {
            annotations: [
              {
                name: "link",
                type: "object",
                title: "External link",
                fields: [
                  defineField({
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (rule) => rule.uri({ allowRelative: true }),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              type: "string",
              title: "Alternative text",
            }),
            defineField({
              name: "caption",
              type: "string",
              title: "Caption",
            }),
          ],
        }),
        defineArrayMember({
          type: "callout",
        }),
        defineArrayMember({
          type: "video",
        }),
        defineArrayMember({
          type: "htmlBlock",
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "heroImage",
      type: "image",
      title: "Featured Image",
      description: "Optional image shown with the article.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alternative Text",
          description: "Describe the image for readers using screen readers.",
        }),
        defineField({
          name: "caption",
          type: "string",
          title: "Caption",
        }),
        defineField({
          name: "credit",
          type: "string",
          title: "Image Source / Credit",
          description: "Name the photographer, organization, or website that provided the image.",
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "excerpt",
      media: "heroImage",
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        media,
        subtitle: subtitle ?? "No summary provided",
      };
    },
  },
});
