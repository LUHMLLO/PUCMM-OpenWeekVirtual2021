const state = {
    showAlert: true
};
const getters = {
    get_Alert_State: state => state.showAlert
};
const mutations = {
    dissmissAlert(state) {
        state.showAlert = !state.showAlert;
        localStorage.setItem("movilAlertState", JSON.stringify(state.showAlert));
    }
};
const actions = {
    dissmiss_alert({ commit }) {
        return commit("dissmissAlert");
    },
    async set_dissmiss_state() {
        let dismissState = JSON.parse(localStorage.getItem("movilAlertState"));
        //console.log(dismissState)
        if (dismissState == false) {
            state.showAlert = false;
        } else {
            state.showAlert = true;
        }
    }
};

export default { state, getters, mutations, actions };
