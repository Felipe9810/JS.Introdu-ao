

function verificarNivel() {
    const resposta = document.getElementById("resposta")
    const nivelSelecionado = document.querySelector("input[name='nivel']:checked")

    if (nivelSelecionado) {
        resposta.innerHTML = "<span style='color:red;'>nivel obrigatorio.</span>"
        return
    }

    const nivel = nivelSelecionado.value 

    switch (nivelSelecionado) {
        case "trainee":
          resposta.innerHTML = "seu nivel é trainee"  

            break;
        case"jr"
          resposta.innerHTML = "seu nivel é junior"
    
        default:
            break;
        case"pl"
             resposta.innerHTML = "seu nivel é pleno"



    }

    console.log(resposta)
    console.log(nivelSelecionado)

    
}