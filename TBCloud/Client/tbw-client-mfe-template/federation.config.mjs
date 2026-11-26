import {
  withNativeFederation,
  fromPackageJson,
} from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'tbw-client-mfe-template',

  exposes: {
    './Index': './src/index.ts',
  },

  //shareScope: autoShareScope({level: 'minor'}),

  shared: {
    ...fromPackageJson({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto',
      build: 'package'
    })
      .patch([
        '@angular/common',
        '@angular/core',
        '@angular/platform-browser',
        '@angular/platform-browser-dynamic',
        '@angular/router',
        '@angular/forms',
        '@angular/animations',
        '@angular/service-worker',
      ], {
        includeSecondaries: { keepAll: true },
      })
      .patch(['@tb/core'], {
        singleton: true,
        strictVersion: false,
      }),
  },

  //sharedMappings: mappingsFromWorkspace({ singleton: true }).filter(['@my-org/*']).get(),

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
    'cron-parser',
    '@angular/compiler',
    // (pkg) => pkg.startsWith("@tb/"),
    // (pkg) => true
  ],


  // Please read our docs about configuring native federation:
  // https://native-federation.com/docs/v4/angular-adapter/configuration/

  features: {
    denseChunking: true,
    denseExternals: true,
    strictImports: false,
  },
});
