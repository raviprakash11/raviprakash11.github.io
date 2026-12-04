/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // static build in ./out (Azure Static Web Apps, Netlify, GitHub Pages)
  trailingSlash: true,
  images: { unoptimized: true },
  // The original KeenThemes Sass uses @import; keep it working and quiet.
  sassOptions: { silenceDeprecations: ['import', 'global-builtin', 'mixed-decls', 'color-functions', 'slash-div', 'legacy-js-api'] },
};
export default nextConfig;
