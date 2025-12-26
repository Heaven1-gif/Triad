local Filter = {}
function Filter.classify(code)
    if code == 404 then return "Г-error: Данные улетели в Космóс" end
    if code == 500 then return "Г-error: РУлетка заклинила" end
    return "Г-error: Неизвестный тип Кваса"
end
return Filter