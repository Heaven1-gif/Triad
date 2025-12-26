--[[
    TRIAD LANGUAGE - COSMOS NEBULA
    Распределение данных (Туманность)
]]

local Nebula = {}

function Nebula.mist(data)
    -- Разбивает данные на мелкие частички
    local particles = {}
    for i = 1, #data do
        table.insert(particles, string.sub(data, i, i))
    end
    print("Triad-Lua: Данные распылены в туманность.")
    return particles
end

return Nebula