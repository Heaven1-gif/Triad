/**
 * TRIAD LANGUAGE ENGINE - MODULE: Āple Memory
 * File: apple_memory.js
 * Назначение: Виртуальное хранилище для Triad
 */

const AppleMemory = {
    storage: new Map(),
    heapSize: 0,
    maxLimit: 256000, 

    saveState: function(key, value) {
        if (this.heapSize >= this.maxLimit) {
            console.error("Г-error: Память Triad переполнена!");
            return false;
        }
        this.storage.set(key, value);
        this.heapSize += JSON.stringify(value).length;
        return true;
    },

    findData: function(key) {
        if (this.storage.has(key)) {
            return this.storage.get(key);
        } else {
            return "Г-error: Данные по адресу " + key + " не найдены в Космóсе";
        }
    },

    clear: function() {
        this.storage.clear();
        this.heapSize = 0;
        console.log("Triad Memory: Очищена.");
    }
};

window.AppleMemory = AppleMemory;