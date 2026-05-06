document.addEventListener("DOMContentLoaded", function () {

    emailjs.init("gZfsxNpF3I47WOqkT");

    const dropArea = document.getElementById("dropArea");
    const fileInput = document.getElementById("fileInput");
    const fileList = document.getElementById("fileList");

    // clicar abre explorador
    dropArea.addEventListener("click", () => {
        fileInput.click();
    });

    // escolher ficheiro
    fileInput.addEventListener("change", showFiles);

    // drag
    dropArea.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropArea.classList.add("dragover");
    });

    dropArea.addEventListener("dragleave", () => {
        dropArea.classList.remove("dragover");
    });

    // drop
    dropArea.addEventListener("drop", (e) => {
        e.preventDefault();
        dropArea.classList.remove("dragover");

        fileInput.files = e.dataTransfer.files;

        showFiles();
    });

    function showFiles() {

        fileList.innerHTML = "";

        for (let file of fileInput.files) {

            const div = document.createElement("div");
            div.textContent = file.name;

            fileList.appendChild(div);
        }
    }

    document.getElementById("contactForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            if (this.mensagem.value.length < 10) {
                alert("Mensagem deve ter pelo menos 10 caracteres.");
                return;
            }

            emailjs.sendForm("service_7266068", "template_11cs1pn", this)
                .then(function () {

                    document.getElementById("contactForm").reset();
                    fileList.innerHTML = "";

                    alert("Enviado com sucesso!");

                }, function (error) {

                    alert("Erro ao enviar.");
                    console.log(error);

                });

        });

});