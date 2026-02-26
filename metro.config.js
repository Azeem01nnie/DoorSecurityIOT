const { getDefaultConfig } = require('expo/metro-config');

module.exports = (async () => {
  const config = await getDefaultConfig(__dirname);
  const { transformer, resolver } = config;

  // SVG as asset (works on web + native with Image component)
  // Treat SVG as static asset - works on web + native with expo-image
  config.resolver = {
    ...resolver,
    assetExts: [...resolver.assetExts, 'svg'],
  };

  return config;
})();
