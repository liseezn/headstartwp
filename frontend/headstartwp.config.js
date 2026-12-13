/** @type {import('@headstartwp/core').HeadlessConfig} */
module.exports = {
  sourceUrl: process.env.NEXT_PUBLIC_HEADLESS_WP_URL || 'https://blog.liseezn.top',
  hostUrl: process.env.NEXT_PUBLIC_HOST_URL || 'http://localhost:3000',
  useWordPressPlugin: true,
  redirectStrategy: '404',
  preview: { usePostLinkForRedirect: true },
  integrations: {
    yoastSEO: { enable: true, optimizeYoastPayload: true },
  },
};
