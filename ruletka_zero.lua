--[[
    TRIAD LANGUAGE - RULETKA ZERO
    Обработка сектора Зеро
]]

local Zero = {}

function Zero.resetAll(memory_stack)
    print("Triad-Lua: ВНИМАНИЕ! Выпало ЗЕРО!")
    for key in pairs(memory_stack) do
        memory_stack[key] = 0
    end
    return "Г-error: Зеро поглотило все значения."
end

return Zero