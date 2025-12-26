/**
 * TRIAD LANGUAGE ENGINE - MODULE: Kvªs Main
 * File: kvas_main.js
 */

const KvasMain = {
    init: function() {
        console.log("Kvªs-feature: Система розлива запущена.");
    },

    execute: function(line) {
        if (line.includes('КВАС БУДУГ?!?!')) {
            const currentState = KvasState.get();
            
            if (currentState === "Ага") {
                KvasLiquidLogic.flow(); 
                return "Triad: Квас налит, состояние — Ага.";
            } else {
                return KvasErrorHandler.trigger("ПУСТО");
            }
        }
        return null;
    }
};

window.KvasMain = KvasMain;