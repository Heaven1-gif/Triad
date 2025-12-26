--[[
    TRIAD LANGUAGE - RULETKA SHUFFLER
    Перемешивание данных
]]

local Shuffler = {}

function Shuffler.mix(list)
    for i = #list, 2, -1 do
        local j = math.random(i)
        list[i], list[j] = list[j], list[i]
    end
    print("Triad-Lua: Данные перемешаны РУлеткой.")
    return list
end

return Shuffler