import { defineField, defineType } from "sanity";

export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
    }),
    defineField({
      name: "overview",
      title: "Short Overview",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "techStack",
      title: "Tech Stack",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "mainImage",
      title: "Project Image / Screenshot",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    // The magic field: allows you to upload actual 3D models for your case studies
    // defineField({
    //   name: "model3D",
    //   title: "3D Model (.glb or .gltf)",
    //   type: "file",
    //   options: {
    //     accept: ".glb,.gltf",
    //   },
    // }),

    defineField({
      name: "challenge",
      title: "The Challenge",
      type: "text",
      description:
        "What was the business or technical problem you were solving?",
      rows: 4,
    }),
    defineField({
      name: "architecture",
      title: "System Architecture",
      type: "text",
      description:
        "How did you solve it technically? (e.g., Why Next.js? Why NestJS?)",
      rows: 4,
    }),
    defineField({
      name: "metrics",
      title: "Impact Metrics",
      type: "array",
      description: "Add up to 3 hard numbers to prove business value.",
      of: [
        {
          type: "object",
          name: "metric",
          fields: [
            {
              name: "value",
              title: "Metric Value (e.g., 40%, 10k+, 200ms)",
              type: "string",
            },
            {
              name: "label",
              title: "Metric Label (e.g., SEO Boost, Active Users)",
              type: "string",
            },
          ],
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: "liveUrl",
      title: "Live Deployment URL",
      type: "url",
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub Repository",
      type: "url",
    }),
  ],
});
