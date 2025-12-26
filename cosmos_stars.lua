--[[
    TRIAD LANGUAGE - COSMOS STARS
    Создание уникальных ID (звезд) для Triad
]]

local Stars = {}

function Stars.spawn()
    local id = "STAR-" .. math.random(1000, 9999) .. "-HX"
    print("Triad-Lua: Рождение новой звезды в Космóсе: " .. id)
    return id
end

return Stars