module.exports = ({ env }) => ({
  // ...
  upload: {
    provider: 'aws-s3',
    providerOptions: {
      accessKeyId: env('AWS_ACCESS_KEY_ID','AKIAJMQ7I4EEEAW2TRYQ'),
      secretAccessKey: env('AWS_ACCESS_SECRET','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'),
      region: env('AWS_REGION','us-east-2'),
      params: {
        Bucket: env('AWS_BUCKET','pucmm-open-week'),
      },
    },
  },
  // ...
});
