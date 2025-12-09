const form = document.querySelector(".form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let validado = true;

    const campos = form.querySelectorAll("input, textarea");

    campos.forEach(campo => {
        campo.classList.remove("erro");

        const msgErroExistente = campo.parentElement.querySelector(".msg-erro");
        if (msgErroExistente) {
            msgErroExistente.remove();
        }

        if (campo.value.trim() === "") {
            validado = false;
            campo.classList.add("erro");

            // cria elemento da mensagem
            const erroMsg = document.createElement("p");
            erroMsg.classList.add("msg-erro");
            erroMsg.textContent = "campo obrigatório";

            campo.parentElement.appendChild(erroMsg);
        }
    });

    if (validado) {
        alert("Formulário enviado com sucesso!");
        form.reset();
    }
});
