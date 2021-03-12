const state = {
  theme: false
};
const getters = {
  get_themeState: state => state.theme
};
const mutations = {
  checkTheme(state) {
    state.themeState = JSON.parse(localStorage.getItem("theme"));
  },
  toggletheme(state) {
    state.theme = !state.theme;
    localStorage.setItem("theme", JSON.stringify(state.theme));
  }
};
const actions = {
  toggle_Theme({ commit }) {
    return commit("toggletheme");
  },
  async set_theme({ commit }) {
    let asyncTheme = JSON.parse(localStorage.getItem("theme"));
    await commit("checkTheme");
    if (!asyncTheme) {
      state.theme = false; //state.themeState is true, toggle light mode
    } else {
      state.theme = true; //state.themeState is true, toggle dark mode
    }
  }
};

export default { state, getters, mutations, actions };
