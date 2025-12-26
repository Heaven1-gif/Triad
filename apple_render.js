/**
 * TRIAD LANGUAGE ENGINE - MODULE: Āple Render
 * File: apple_render.js
 */

const AppleRender = {
    renderTarget: 'terminal', 

    display: function(content) {
        const terminal = document.getElementById(this.renderTarget);
        if (!terminal) {
            console.error("Г-error: Цель для рендеринга не найдена.");
            return;
        }

        const entry = document.createElement('div');
        entry.style.borderLeft = "3px solid #00ff00";
        entry.style.paddingLeft = "10px";
        entry.style.margin = "5px 0";
        entry.innerHTML = `<span style="color: #ff00ff;">[Āple-View]:</span> ${content}`;
        
        terminal.appendChild(entry);
        terminal.scrollTop = terminal.scrollHeight;
    },

    flashEffect: function() {
        document.body.style.opacity = "0.5";
        setTimeout(() => document.body.style.opacity = "1", 100);
    }
};

window.AppleRender = AppleRender;