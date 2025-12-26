--[[
    TRIAD LANGUAGE - RULETKA SPIN
    Главный скрипт вращения барабана
]]

local Spin = {}

function Spin.start(data)
    local bullet_index = math.random(1, 6)
    print("Triad-Lua: РУлетка запущена... Барабан крутится...")
    
    if bullet_index == 1 then
        return "Г-error: Слот оказался заряжен! Данные стерты."
    else
        return "Triad-OK: Слот пустой. Данные: " .. tostring(data)
    end
end

return Spin