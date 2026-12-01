const versions = require("./versions.json");

const config = {
  title: "Maintainerr Documentation",
  tagline: "Documentation for the Maintainerr project.",
  favicon: "img/favicon.ico",
  url: "https://docs.maintainerr.info",
  baseUrl: "/",
  organizationName: "Maintainerr",
  projectName: "Maintainerr_docs",
  customFields: {
    feedbackIssueUrl:
      "https://github.com/Maintainerr/Maintainerr_docs/issues/new/choose",
    privacyPolicyUrl: "https://maintainerr.info/privacy",
    matomo: {
      siteId: "2",
      trackerUrl: "https://analytics.maintainerr.info/",
      enabled: true,
    },
  },
  trailingSlash: true,
  headTags: [
    {
      tagName: "script",
      attributes: { type: "application/ld+json" },
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://docs.maintainerr.info/#website",
        name: "Maintainerr Documentation",
        alternateName: "Maintainerr Docs",
        url: "https://docs.maintainerr.info/",
        inLanguage: "en",
        publisher: {
          "@type": "Organization",
          name: "Maintainerr",
          url: "https://maintainerr.info/",
          sameAs: ["https://github.com/Maintainerr"],
        },
      }),
    },
  ],
  onBrokenLinks: "warn",
  staticDirectories: ["static"],
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },
  plugins: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        indexDocs: true,
        indexBlog: true,
        docsRouteBasePath: "/",
        blogRouteBasePath: "/blog",
      },
    ],
  ],
  presets: [
    [
      "classic",
      {
        docs: {
          path: "docs",
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
          includeCurrentVersion: true,
          versions: {
            // Next documents unreleased changes; keep it out of search results.
            current: { noIndex: true },
          },
        },
        blog: {
          blogTitle: "Maintainerr Walkthroughs",
          blogDescription:
            "A collection of walkthroughs and tutorials for using Maintainerr.",
          postsPerPage: "ALL",
          sortPosts: "ascending",
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
        sitemap: {
          // List only the latest docs. versions[0] is served at the site root;
          // older snapshots and Next stay reachable from the version dropdown.
          ignorePatterns: [
            "/next/**",
            ...versions.slice(1).map((version) => `/${version}/**`),
            "/search/**",
          ],
        },
      },
    ],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: "dark",
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    image: "img/docs_image.png",
    metadata: [
      { property: "og:site_name", content: "Maintainerr Documentation" },
    ],
    tableOfContents: {
      maxHeadingLevel: 4,
    },
    navbar: {
      hideOnScroll: true,
      title: "Maintainerr Docs",
      logo: {
        alt: "Maintainerr logo",
        src: "img/logo_icon.svg",
        width: 32,
        height: 32,
      },
      items: [
        { to: "/installation", label: "Get Started", position: "left" },
        { to: "/configuration", label: "Configuration", position: "left" },
        { to: "/rules", label: "Rules", position: "left" },
        {
          type: "docsVersionDropdown",
          position: "right",
          dropdownActiveClassDisabled: true,
        },
        { to: "/blog", label: "Walkthroughs", position: "left" },
        {
          href: "https://maintainerr.info",
          label: "Website",
          position: "right",
        },
        {
          href: "https://github.com/maintainerr/maintainerr",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            { label: "Installation", to: "/installation" },
            { label: "Configuration", to: "/configuration" },
            { label: "API", to: "/api" },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Changelog",
              href: "https://github.com/Maintainerr/Maintainerr/releases",
            },
            {
              label: "Status of Services",
              href: "https://status.maintainerr.info",
            },
            {
              label: "Feature Requests",
              href: "https://features.maintainerr.info/?view=most-wanted",
            },
            {
              label: "Discord",
              href: "https://discord.maintainerr.info",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "Maintainerr website",
              href: "https://maintainerr.info",
            },
            {
              label: "Docker Hub",
              href: "https://hub.docker.com/r/maintainerr/maintainerr/",
            },
            {
              label: "GHCR Package",
              href: "https://ghcr.io/maintainerr/maintainerr",
            },
          ],
        },
      ],
      logo: {
        alt: "Maintainerr logo",
        src: "img/logo.svg",
        width: 250,
        height: 72,
      },
      copyright: `Copyright (c) ${new Date().getFullYear()} Maintainerr`,
    },
  },
};

module.exports = config;
