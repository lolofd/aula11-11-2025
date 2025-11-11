let email = document.querySelector("#examplelInputemail1").textContent
let senha = document.querySelector("#exempleinputpassword1").textContent
let login = document.querySelector("#login")
// criamos variaveis para armezenar o valor que digitamos no formulário
// o comando alert é usado para imprimir o valor
// 
//  das variaveis na tela
alert(email,senha)
// banco9 de dados fake 
let emailbanco = "fulanodetal@gamail.com"
let senhabanco = "lorranny123"
login.addEventListener("click",()=>{
    e.preventDefaul();
    if(email.value===emailbanco && senha.value === senhabanco) 
  {
    alert("acesso permitido")

    }else{
        console.log(email.value,senha.valeu)
        alert("acesso nagado")
    }

    
})

