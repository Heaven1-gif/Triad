local Luck = {}
function Luck.check()
    return math.random() > 0.5 and "Везение" or "Неудача"
end
return Luck