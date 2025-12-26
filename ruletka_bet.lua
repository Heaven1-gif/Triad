--[[
    TRIAD LANGUAGE - RULETKA BET
    Логика ставок внутри кода
]]

local Bet = {}

function Bet.place(probability, action_callback)
    local roll = math.random(1, 100)
    if roll <= probability then
        print("Triad-Lua: Ставка сыграла!")
        action_callback()
    else
        print("Triad-Lua: Ставка проиграна.")
        return "Г-error: Риск не оправдался."
    end
end

return Bet