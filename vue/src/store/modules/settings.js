const state = {
  settings: false
};
const getters = {
  get_settingsState: state => state.settings
};
const mutations = {
  toggleSettings(state) {
    state.settings = !state.settings;
  }
};
const actions = {
  toggleSettings({ commit }) {
    return commit("toggleSettings");
  }
};

export default { state, getters, mutations, actions };
