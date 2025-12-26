--[[
    TRIAD LANGUAGE - G-ERROR FINAL
    Завершение работы системы при критическом сбое
]]

local Final = {
    exit_code = "FATAL_TRIAD_STOP",
    reason = "Квас пролит безвозвратно"
}

function Final.shutdown(error_report)
    print("------------------------------------------")
    print("TRIAD EMERGENCY SHUTDOWN")
    print("ОТЧЕТ: " .. tostring(error_report))
    print("СТАТУС: Г-error победила.")
    print("------------------------------------------")
    
    -- Финальный сигнал для JS-ядра
    return false 
end

return Final