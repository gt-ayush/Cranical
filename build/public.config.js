// electron-builder config for the PUBLIC build.
// Same code, but the embedded Telegram app key (src/chave-api.dat) is left out, so whoever
// installs it must paste their own api_id/api_hash in Options. Different appId/productName
// means it can live side by side with the personal build.
const pkg = require('../package.json');
const base = pkg.build;

module.exports = {
  ...base,
  appId: 'com.dimzfrantic.cranical.public',
  // baked into the packaged package.json; main.js uses it to pick a separate data folder
  extraMetadata: { variant: 'public' },
  productName: 'Cranical Public',
  files: [
    ...base.files,
    '!src/chave-api.dat',
  ],
  nsis: {
    ...base.nsis,
    shortcutName: 'Cranical Public',
    artifactName: 'Cranical-Public-${version}-setup.${ext}',
  },
  portable: {
    ...base.portable,
    artifactName: 'Cranical-Public-${version}-portable.${ext}',
  },
  directories: {
    ...base.directories,
    output: 'dist-public',
  },
};
