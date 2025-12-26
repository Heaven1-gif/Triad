--[[
    TRIAD LANGUAGE - RULETKA WIN
    Удвоение данных при выигрыше
]]

local Win = {}

function Win.double(value)
    if type(value) == "number" then
        print("Triad-Lua: Джекпот! Число удвоено.")
        return value * 2
    end
    return value .. "_WINNER"
end

return Win