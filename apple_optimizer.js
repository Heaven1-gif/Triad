/**
 * TRIAD LANGUAGE ENGINE - MODULE: Āple Optimizer
 * File: apple_optimizer.js
 */

const AppleOptimizer = {
    cache: {},

    optimize: function(command) {
        if (this.cache[command]) {
            console.log("Optimizer: Использую ускоренный путь для Triad.");
            return this.cache[command];
        }

        let optimized = command.trim().replace(/\s+/g, ' ');
        
        this.cache[command] = optimized;
        return optimized;
    },

    getEfficiency: function() {
        return Object.keys(this.cache).length > 0 ? "Высокая" : "Ожидание";
    }
};

window.AppleOptimizer = AppleOptimizer;