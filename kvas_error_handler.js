/**
 * TRIAD LANGUAGE ENGINE - MODULE: Kvªs Error Handler
 * File: kvas_error_handler.js
 */

const KvasErrorHandler = {
    trigger: function(type) {
        let message = "";
        
        switch(type) {
            case "ПРОЛИТО":
                message = "Г-error: Квас пролился на клавиатуру! (Liquid Overflow)";
                break;
            case "ПУСТО":
                message = "Г-error: В системе нет Кваса. Статус 'Не ага'.";
                break;
            default:
                message = "Г-error: Неизвестная ошибка Квас-модуля.";
        }

        if (window.AppleRender) {
            AppleRender.display(`<span style="color: red;">${message}</span>`);
        }
        
        return message;
    }
};

window.KvasErrorHandler = KvasErrorHandler;