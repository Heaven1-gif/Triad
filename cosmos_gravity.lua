--[[
    TRIAD LANGUAGE - COSMOS GRAVITY
    Управляет весом данных в функции Космóс
]]

local Gravity = {}

function Gravity.calculateWeight(data)
    -- В Triad размер строки определяет её гравитацию
    local weight = string.len(tostring(data))
    print("Triad-Lua: Гравитация объекта: " .. weight .. "G")
    return weight
end

function Gravity.attract(obj1, obj2)
    if not obj1 or not obj2 then 
        return "Г-error: Нечего притягивать в Космóсе" 
    end
    print("Triad-Lua: Слияние данных через гравитацию...")
    return obj1 .. "_" .. obj2
end

return Gravity