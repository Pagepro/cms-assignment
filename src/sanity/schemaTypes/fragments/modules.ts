import { defineField } from "sanity";

export default defineField({
  name: "modules",
  description: "Page content",
  type: "array",
  of: [
    { type: "card-list" },
    { type: "custom-html" },
    { type: "hero" },
    { type: "hero.split" },
    { type: "richtext-module" },
    { type: "search-module" },
    { type: "feature" },
  ],
  options: {
    insertMenu: {
      views: [
        {
          name: "grid",
          previewImageUrl: (schemaType) => `/admin/thumbnails/${schemaType}.webp`,
        },
        { name: "list" },
      ],
      groups: [
        { name: "hero", of: ["hero", "hero.split"] },
        { name: "features", of: ["feature"] },
        {
          name: "lists",
          of: ["card-list"],
        },
      ],
    },
  },
});
