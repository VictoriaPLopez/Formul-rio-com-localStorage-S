const form = document.getElementById('formCliente')
form.addEventListener("submit", function(event){
    event.preventDefault()
    let clientes = []
    let radios = document.getElementsByName('sexo')
    let sexo 
    for(let i = 0; i < radios.length; i++){
        if(radios[i].checked){
            sexo = radios[i].value
        }
    }
    const clienteObj = {
        nome : document.getElementById('nome').value,
        sexo : sexo,
        email: document.getElementById('email').value,
        cpf : document.getElementById('cpf').value,
        endereço :{
            logradouro:document.getElementById('logradouro').value,
            numero:document.getElementById('num').value,
            complemento : document.getElementById('complemento').value,
            bairro: document.getElementById('bairro').value,
            cidade :document.getElementById('cidade').value,
            uf:document.getElementById('uf').options[document.getElementById('uf').selectedIndex].text,
            cep : document.getElementById('cep').value
        }

    }
    if(localStorage.clils){
        clientes = JSON.parse(localStorage.getItem('clils'))
    
    }
    clientes.push(clienteObj)
    localStorage.clils = JSON.stringify(clientes)
    alert("Cliente cadastrado com sucesso!")
    document.getElementById('formCliente').reset()
})
