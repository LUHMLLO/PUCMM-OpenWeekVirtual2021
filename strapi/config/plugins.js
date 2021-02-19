module.exports = ({ env }) => ({
  // ...
  upload: {
    provider: 'aws-s3',
    providerOptions: {
      accessKeyId: env('AWS_ACCESS_KEY_ID','AKIAJGCZNG2R7ZJ5HMRA'),
      secretAccessKey: env('AWS_ACCESS_SECRET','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'),
      region: env('AWS_REGION','us-east-2'),
      params: {
        Bucket: env('AWS_BUCKET','pucmm-open-week'),
      },
    },
  },
  // ...
});
