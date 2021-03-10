const state = {
  sidebar: false
};
const getters = {
  get_sidebarState: state => state.sidebar
};
const mutations = {
  toggleSidebar(state) {
    state.sidebar = !state.sidebar;
  }
};
const actions = {
  toggleSidebar({ commit }) {
    return commit("toggleSidebar");
  }
};

export default { state, getters, mutations, actions };
