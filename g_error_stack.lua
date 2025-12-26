local ErrorStack = {}
function ErrorStack.trace(line_number, func_name)
    local report = "Г-error в строке " .. line_number .. " (Функция: " .. func_name .. ")"
    print("Triad-Log: Улика зафиксирована -> " .. report)
    return report
end
return ErrorStack