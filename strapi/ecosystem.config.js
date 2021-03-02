module.exports = {
  apps: [
    {
      name: "strapi",
      script: "npm",
      args: "start"
    }
  ]
};

//pm2 start ecosystem.config.js
