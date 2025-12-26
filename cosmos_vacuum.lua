--[[
    TRIAD LANGUAGE - COSMOS VACUUM
    Очистка пространства от пустых данных
]]

local Vacuum = {}

function Vacuum.clean(heap)
    print("Triad-Lua: Запуск Вакуума. Поглощение пустоты...")
    local count = 0
    for k, v in pairs(heap) do
        if v == nil or v == "" then
            heap[k] = nil
            count = count + 1
        end
    end
    print("Triad-Lua: Вакуум поглотил " .. count .. " единиц мусора.")
    return count
end

return Vacuum