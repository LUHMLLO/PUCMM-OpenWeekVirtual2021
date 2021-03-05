module.exports = ({ env }) => ({
  // ...
  upload: {
    provider: "aws-s3",
    providerOptions: {
      accessKeyId: env("AWS_ACCESS_KEY_ID", "AKIAITHE2WJLYNKQH2WQ"),
      secretAccessKey: env("AWS_ACCESS_SECRET", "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"),
      region: env("AWS_REGION", "us-east-2"),
      params: {
        Bucket: env("AWS_BUCKET", "pucmm-open-week")
      }
    }
  }
  // ...
});
