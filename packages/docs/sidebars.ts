import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  handOnSidebar: [
    {
      type: "doc",
      id: "handbook/quick-start-tutorial.context",
      label: "Quick Start Tutorial",
    },
    {
      type: "doc",
      id: "handbook/queue/examples.context",
      label: "Queue Examples",
    },
    {
      type: "doc",
      id: "handbook/scheduler/examples.context",
      label: "Scheduler Examples",
    },
  ],
  handbookSidebar: [
    {
      type: "doc",
      id: "handbook/index.context",
      label: "Introduction",
    },
    {
      type: "category",
      label: "Architecture",
      items: [
        "handbook/architecture/index.context",
        "handbook/architecture/onion-architecture.context",
        "handbook/architecture/layers.context",
      ],
    },
    {
      type: "category",
      label: "Dependency Injection",
      items: [
        "handbook/injection/index.context",
        "handbook/injection/container-builder.context",
        "handbook/injection/types.context",
      ],
    },
    {
      type: "category",
      label: "Decorators",
      items: [
        "handbook/decorators/index.context",
        "handbook/decorators/http.context",
        "handbook/decorators/auth.context",
      ],
    },
    {
      type: "category",
      label: "Controller",
      items: [
        "handbook/controller/index.context",
        "handbook/controller/setup.context",
        "handbook/controller/type-safety.context",
        "handbook/controller/authorization.context",
        "handbook/controller/examples.context",
      ],
    },
    {
      type: "category",
      label: "Service",
      items: [
        "handbook/service/index.context",
        "handbook/service/setup.context",
        "handbook/service/transactions.context",
        "handbook/service/error-handling.context",
        "handbook/service/examples.context",
      ],
    },
    {
      type: "category",
      label: "Database",
      items: [
        "handbook/database/index.context",
        "handbook/database/entities.context",
        "handbook/database/relationships.context",
        "handbook/database/migrations.context",
        "handbook/database/examples.context",
      ],
    },
    {
      type: "category",
      label: "Authentication",
      items: [
        "handbook/authentication/index.context",
        "handbook/authentication/architecture.context",
        "handbook/authentication/strategies.context",
        "handbook/authentication/types.context",
        "handbook/authentication/examples.context",
      ],
    },
    {
      type: "category",
      label: "Queue",
      items: [
        "handbook/queue/index.context",
        "handbook/queue/architecture.context",
        "handbook/queue/decorators.context",
        "handbook/queue/worker-builder.context",
        "handbook/queue/worker-handler.context",
        "handbook/queue/types.context",
      ],
    },
    {
      type: "category",
      label: "Scheduler",
      items: [
        "handbook/scheduler/index.context",
        "handbook/scheduler/architecture.context",
        "handbook/scheduler/decorators.context",
        "handbook/scheduler/server-builder-schedule.context",
        "handbook/scheduler/scheduled-task.context",
        "handbook/scheduler/types.context",
      ],
    },
    {
      type: "category",
      label: "Integrations",
      items: [
        {
          type: "category",
          label: "Email",
          items: [
            "handbook/integrations/email/index.context",
            "handbook/integrations/email/binding-options.context",
            "handbook/integrations/email/runtime.context",
            "handbook/integrations/email/bind-time.context",
            "handbook/integrations/email/providers.context",
            "handbook/integrations/email/types.context",
            "handbook/integrations/email/custom-provider.context",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Project Structure",
      items: [
        "handbook/project-structure/index.context",
        "handbook/project-structure/folders.context",
        "handbook/project-structure/types.context",
      ],
    },
    {
      type: "category",
      label: "Common",
      items: [
        "handbook/common/best-practices.context",
        "handbook/common/error-handling.context",
        "handbook/common/code-templates.context",
      ],
    },
    {
      type: "category",
      label: "Guides",
      items: ["handbook/guides/requirements.context", "handbook/guides/troubleshooting.context"],
    },
    {
      type: "doc",
      id: "handbook/resources.context",
      label: "Resources",
    },
  ],
  apiSidebar: [
    {
      type: "category",
      label: "MangoJS",
      link: { type: "doc", id: "api/index" },
      items: [{ type: "autogenerated", dirName: "api/MangoJS/namespaces" }],
    },
  ],
};

export default sidebars;
