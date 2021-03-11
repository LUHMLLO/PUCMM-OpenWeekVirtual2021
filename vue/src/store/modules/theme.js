const state = {
  theme: false
};
const getters = {
  get_themeState: state => state.theme
};
const mutations = {
  toggletheme(state) {
    state.theme = !state.theme;
  }
};
const actions = {
  toggle_Theme({ commit }) {
    return commit("toggletheme");
  }
};

export default { state, getters, mutations, actions };
