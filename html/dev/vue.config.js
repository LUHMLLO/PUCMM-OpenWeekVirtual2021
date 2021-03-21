const path = require("path");
module.exports = {
  pwa: {
    workboxOptions: {
      exclude: [/_redirects/, /_headers/, /netlify.toml/, /render.yaml/],
      skipWaiting: true,
      clientsClaim: true,
    },
    manifestOptions: {
      icons: [
        {
          src: "/icon.png",
          sizes: "16x16 24x24 32x32 50x50 64x64 72x72 96x96 120x120 128x128 144x144 152x152 180x180 192x192 384x384 512x512",
          type: "image/png"
        }
      ],
      name: "PUCMM OPEN WEEK VIRTUAL 2021",
      short_name: "OPENWEEK VIRTUAL 2021",
      display: "standalone",
      orientation: "landscape",
      theme_color: "#000000",
      msTileColor: "#000000",
      background_color: "#000000",
      appleMobileWebAppStatusBarStyle: "#000000",
      appleMobileWebAppCapable: "yes"
    }
  },

  publicPath: process.env.NODE_ENV === "production" ? "/platform" : "/",

  outputDir: path.resolve(__dirname, "../platform/"),
  chainWebpack: config => {
    config.resolve.alias.set("@api", path.resolve(__dirname, "./src/api"));
  }
};
