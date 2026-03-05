var Interface = /** @class */ (function () {
    function Interface() {
        this.keys = document.getElementsByClassName("key");
    }
    Interface.prototype.setNewLetter = function (turn, position, letter) {
        Array.from(document.getElementById("row_".concat(turn)).children)[position].textContent = letter;
    };
    Interface.prototype.deleteLetter = function (turn, position) {
        Array.from(document.getElementById("row_".concat(turn)).children)[position].textContent = "";
    };
    Interface.prototype.changeGridCellLetter = function (turn, position, state) {
        var positionClass = "cell-grey";
        if (state == "rightLetter")
            positionClass = "cell-green";
        if (state == "misplacedLetter")
            positionClass = "cell-orange";
        Array.from(document.getElementById("row_".concat(turn)).children)[position].classList.add(positionClass);
    };
    Interface.prototype.changeKeyboardElementBackground = function (code, state) {
        var positionClass = "cell-grey";
        if (state == "rightLetter")
            positionClass = "cell-green";
        if (state == "misplacedLetter")
            positionClass = "cell-orange";
        for (var _i = 0, _a = this.keys; _i < _a.length; _i++) {
            var key = _a[_i];
            if (key.value == code && code !== "Enter" && code !== "Backspace") {
                key.classList.add(positionClass);
            }
        }
    };
    return Interface;
}());
export { Interface };
