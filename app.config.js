import appJson from './app.json';

// Point Expo Router to the custom source folder
process.env.EXPO_ROUTER_APP_ROOT = 'src';

export default ({ config }) => ({
  ...config,
  ...appJson.expo,
});
