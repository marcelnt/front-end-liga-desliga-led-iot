const botaoLigar        = document.getElementById('btnOn')
const botaoDesligar     = document.getElementById('btnOff')

const url = 'https://back-and-sensores-movimento-iot-api.onrender.com/v2/iot/led'

const ligarDesligar = async function(status){

    let dados = {"comando": status}
    //Encaminha os dados do livro para a API inserir o livro (POST)
    let response = await fetch(url, {
        method:     'POST',
        mode:       'cors',
        headers:    {'content-type': 'application/json'},
        body:       JSON.stringify(dados)   
    })

    if(response.status == 200){
        console.log(dados)
        alert('Registro Enviado com sucesso!')

        //Recarrega a lista de livros para visualizar o novo livro
        //listarLivros(await getDadosLivrosAPI())
    }else
        alert('Não foi possível Enviar os dados !!!')
}



botaoLigar.addEventListener('click', function(){
   ligarDesligar('ligar')
})

botaoDesligar.addEventListener('click', function(){
   ligarDesligar('desligar')
})