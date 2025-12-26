/**
 * TRIAD LANGUAGE ENGINE - MODULE: Āple Security
 * File: apple_security.js
 */

const AppleSecurity = {
    forbiddenSymbols: ['<script>', 'eval(', 'db.drop'],

    validateCode: function(codeLine) {
        console.log("Security Check: Проверка безопасности Triad...");

        for (let symbol of this.forbiddenSymbols) {
            if (codeLine.toLowerCase().includes(symbol)) {
                return {
                    isSafe: false,
                    error: "Г-error: Обнаружена угроза безопасности в строке!"
                };
            }
        }

        if (codeLine.includes('(Āple)') && !codeLine.includes('-!')) {
            return {
                isSafe: false,
                error: "Г-error: Критическая утечка синтаксиса! Пропущен '-!'"
            };
        }

        return { isSafe: true };
    }
};

window.AppleSecurity = AppleSecurity;