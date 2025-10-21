import { defineField, defineType } from "sanity";
import { TfiLayoutColumn2, TfiLayoutCtaBtnLeft } from "react-icons/tfi";

export default defineType({
  name: "feature",
  title: "Feature",
  icon: TfiLayoutColumn2,
  type: "object",
  groups: [
    { name: "content", default: true },
    { name: "asset", title: "Background image" },
    { name: "options" },
  ],
  fields: [
    // Content
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
        sortable: false,
      },
      validation: (Rule) => Rule.max(3),
      group: "content",
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "richText",
      group: "content",
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      group: "content",
      of: [
        defineField({
          name: "featureItem",
          title: "Feature",
          icon: TfiLayoutCtaBtnLeft,
          type: "object",
          fields: [
            defineField({
              name: "icon",
              title: "Icon",
              type: "array",
              of: [{ type: "icon" }],
              validation: (Rule) => Rule.max(1),
            }),
            defineField({
              name: "title",
              title: "Subheading",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "text",
              title: "Description",
              type: "text",
              rows: 2,
            }),
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "text",
            },
          },
        }),
      ],
      validation: (Rule) => Rule.min(1).max(2),
    }),
    defineField({
      name: "ctas",
      title: "Call-to-actions",
      type: "array",
      of: [{ type: "cta" }],
      group: "content",
    }),
    // Asset
    defineField({
      name: "assets",
      title: "Background image",
      type: "array",
      of: [{ type: "img" }],
      validation: (Rule) => Rule.max(1),
      group: "asset",
    }),
    // Options
    defineField({
      name: "options",
      title: "Module options",
      type: "module-options",
      group: "options",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "assets.0.image",
    },
    prepare({ title, media }) {
      return {
        title: title || "Feature section",
        subtitle: `Feature`,
        media,
      };
    },
  },
});
