/**
 * TRIAD LANGUAGE ENGINE - MODULE: Āple Parser
 * File: apple_parser.js
 * Назначение: Чтение синтаксиса ВБЭЫЖУР
 */

const AppleParser = {
    pattern: /\/([А-ЯЁ\s\?\,\!]+)\s?\(Āple\)\-\!/,

    parse: function(line) {
        const match = line.match(this.pattern);
        
        if (match) {

            const commandBody = match[1].trim();
            console.log("Triad Parser: Найдена команда Āple ->", commandBody);
            return {
                valid: true,
                action: commandBody,
                timestamp: Date.now()
            };
        } else {
            return {
                valid: false,
                errorType: "Г-error",
                message: "Нарушен синтаксис ВБЭЫЖУР или пропущен (Āple)-!"
            };
        }
    },

    validateSymbols: function(text) {
        return text.includes("ГДЭ?");
    }
};

window.AppleParser = AppleParser;