/**
 * TRIAD LANGUAGE ENGINE - MODULE: Kvªs State
 * File: kvas_state.js
 */

const KvasState = {
    currentStatus: "Ага", // По умолчанию всё "Ага"

    set: function(status) {
        this.currentStatus = status;
        console.log(`State Changed: Теперь состояние Triad — ${status}`);
    },

    get: function() {
        return this.currentStatus;
    },

    toggle: function() {
        this.currentStatus = (this.currentStatus === "Ага") ? "Не ага" : "Ага";
    }
};

window.KvasState = KvasState;