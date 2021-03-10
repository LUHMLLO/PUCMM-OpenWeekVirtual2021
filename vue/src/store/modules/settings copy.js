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
  toggletheme({ commit }) {
    return commit("toggletheme");
  }
};

export default { state, getters, mutations, actions };
