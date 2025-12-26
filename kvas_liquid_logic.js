/**
 * TRIAD LANGUAGE ENGINE - MODULE: Kvªs Liquid Logic
 * File: kvas_liquid_logic.js
 */

const KvasLiquidLogic = {
    viscosity: 1.0,

    flow: function() {
        console.log("LiquidLogic: Данные перетекают в регистры...");
        // Имитация динамического изменения типов данных
        this.viscosity = Math.random();
        if (this.viscosity < 0.2) {
            KvasErrorHandler.trigger("ПРОЛИТО");
        }
    },

    getViscosity: function() {
        return this.viscosity > 0.5 ? "Густой квас" : "Разбавленный";
    }
};

window.KvasLiquidLogic = KvasLiquidLogic;