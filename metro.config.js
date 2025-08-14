const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const defaultConfig = getDefaultConfig(__dirname);
const config = {
  resolver: {
    ...defaultConfig.resolver,
    assetExts: [...defaultConfig.resolver.assetExts, 'png'],
    extraNodeModules: {
      // Ensure a single metro-transform-worker is used
      'metro-transform-worker': path.resolve(
        __dirname,
        'node_modules/metro-transform-worker',
      ),
    },
  },
  transformer: {
    ...defaultConfig.transformer,
  },
};

module.exports = mergeConfig(defaultConfig, config);
