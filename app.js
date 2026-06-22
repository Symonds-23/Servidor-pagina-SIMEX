document.getElementById("formulario").addEventListener("submit", async (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const descripcion = document.getElementById("descripcion").value;

    await fetch("http://localhost:3000/guardar", {
        method: "POST",
        headers: {
             "Content-Type": "application/json"
        },
        body: JSON.stringify({ titulo, descripcion })
    });

    alert("Guardado");

});