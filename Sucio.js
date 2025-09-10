var d = document.getElementById("descripcion");
var m = document.getElementById("monto");
var t = document.getElementById("tipo");
var b = document.getElementById("agregarBtn");
var h = document.getElementById("historial");
var tot = document.getElementById("total");

var total = 0;


// Funcion para sumar al total
function sumaTotal(v) {
    total = total + v;
    tot.innerText = total;
}

// Funcion para agregar al historial
function agregarHistorial(desc, monto, tipo) {
    var li = document.createElement("li");
    li.innerText = tipo + ": " + desc + " - " + monto;

    var btnDel = document.createElement("button");
    btnDel.innerText = "X";
    btnDel.onclick = function() {
        h.removeChild(li);
        if(tipo=="ingreso") {
            total = total - monto;
        } else {
            total = total + monto;
        }
        tot.innerText = total;
    }

    li.appendChild(btnDel);
    h.appendChild(li);
}

b.addEventListener("click", function() {
    var descInput = d.value;
    var montoInput = parseFloat(m.value);
    var tipoInput = t.value;

    if(descInput=="" || isNaN(montoInput) || montoInput<=0) {
        alert("Pon descripcion y monto valido");
        return;
    }

    agregarHistorial(descInput, montoInput, tipoInput);

    if(tipoInput=="ingreso") {
        total = total + montoInput;
    } else {
        total = total - montoInput;
    }
    tot.innerText = total;


    d.value = "";
    m.value = "";
});
