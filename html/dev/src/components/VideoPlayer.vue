<template>
  <div class="w-100 h-100">
    <iframe
      class="w-100 h-100"
      :src="
        'https://www.youtube.com/embed/' +
        getVideoID +
        '?origin=http:0.0.0.0&amp;iv_load_policy=3&amp;modestbranding=1&amp;playsinline=1&amp;showinfo=0&amp;rel=0&amp;enablejsapi=1'
      "
      allowfullscreen
      allowtransparency
      allow="autoplay"
    ></iframe>
  </div>
</template>

<script>
export default {
  props: {
    VideoUrl: {
      type: String,
      default: "https://www.youtube.com/watch?v=dhsWXZYJoQo"
    }
  },
  computed: {
    getVideoID() {
      return this.youtube_parser(this.VideoUrl);
    }
  },
  methods: {
    youtube_parser: function (url) {
      var regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
      var match = url.match(regExp);
      return match && match[7].length == 11 ? match[7] : false;
    }
  }
};
</script>
