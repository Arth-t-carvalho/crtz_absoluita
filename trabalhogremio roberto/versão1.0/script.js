// antes de tudo queria compartilha um ngc mt foda que eu tava vendo e queria testar nesse codigo 
// bla entao eu tava vendo uma fita chamada local storage certo?
// e tipo imagina que localStorage é uma carteira no nacegador que guarda as coisas olha esse mapa mental 

// LocalStorage = a bolsa do navegador que vamos guarda os ngc.. const bruto = localStorage.getItem(chave);
// chave        = nome da gaveta
// valor        = tudo que você guarda dentro (em texto)
// lerStorage   = abrir a gaveta e pegar o que tem
// salvarStorage= colocar algo dentro da gaveta
// o valor padrao e tipo uma saida secundaria quando n tem nada vc aplica ela por isso eh chave, valor padrao
// ai tipo se tiver coisa entra na chave se n entra na saida padrao que e um array vazio
// essa e a logica mais dificil por isso to focando mais nela se vcs compenrederm isso o resto e tudo coisa
// manjada ja,




// Função para ler dados do localStorage
function lerStorage(chave, valorPadrao){
  try {
    const bruto = localStorage.getItem(chave); 
    return bruto ? JSON.parse(bruto) : valorPadrao; 
  } catch(e) {
    return valorPadrao; // caso dê erro, retorna valor padrão
  }
}

function salvarStorage(chave, valor){
  localStorage.setItem(chave, JSON.stringify(valor)); // converte pra JSON e salva
}

//Imagina assim: você tem uma gaveta no navegador chamada localStorage.
//Você pode guardar coisas lá
//Você pode pegar coisas de lá
//salvarStorage guardar na gaveta.... (salvarStorage("meusNomes", ["Ana", "Beto"]);)
//qui você tá dizendo: “Gaveta, guarda essa lista com a etiqueta ‘meusNomes’”.O JSON.stringify só transforma a lista em texto pra caber na gaveta.
//msm logica usada na atividade 3 e 4 da json do robertin
//lerStorage pegar da gaveta.... const nomes = lerStorage("meusNomes", []);

//Aqui você tá dizendo: “Gaveta, me dá o que está na etiqueta ‘meusNomes’” no caso aquele array ali em cima.
//Se não tiver nada na gaveta, ele devolve a lista vazia [] pq o array n foi prenchido.
//Ele também transforma de volta de texto pra lista de verdade (com JSON.parse).



// Bom, aqui tano usando o DOMContentLoaded, que dispara quando toda a página
// (HTML + DOM) já carregou, evitando erros de elementos ainda não existentes
document.addEventListener('DOMContentLoaded', ()=>{

  // Chamamos funções específicas somente se os elementos existirem na página
  if(document.getElementById('lista-eventos-home')) iniciarHome();
  if(document.getElementById('form-cadastro')) iniciarCadastro();
  if(document.getElementById('galeria')) iniciarGaleria();
  if(document.getElementById('form-evento')) iniciarAgenda();

});

//primira coisa da pagina
// Exibe os eventos na página inicial
function iniciarHome(){
  // Pegamos os eventos que estão salvos no localStorage com a chave 'eventos_grêmio'
  // Se não existir nada ainda, usamos um array vazio como valor padrão
  const eventos = lerStorage('eventos_grêmio',[]); 

  // Pegamos o container da página onde os eventos vão aparecer
  const lista = document.getElementById('lista-eventos-home');

  // Se não existir esse container (por exemplo, estamos em outra página),
  // a função simplesmente para aqui para não dar erro
  if(!lista) return; 

  // Se não houver nenhum evento cadastrado, mostramos uma mensagem simples
  if(eventos.length === 0){
    lista.innerHTML = "<p>Nenhum evento cadastrado ainda.</p>";
    return;
  }

  // Se houver eventos, vamos criar o HTML para cada um
  // map percorre cada evento do array 'eventos' e monta um bloco de HTML
  // ev.titulo = título do evento
  // ev.descricao = descrição do evento
  // ev.data = data do evento (aqui convertemos pra formato legível com toLocaleString)
  // ev.local = local onde vai acontecer
  lista.innerHTML = eventos.map(ev => `
    <div class="cartao-evento">
      <h4>${ev.titulo}</h4>
      <p>${ev.descricao}</p>
      <small>${new Date(ev.data).toLocaleString()} - ${ev.local}</small>
    </div>
  `).join(""); // join("") transforma o array de HTML em uma única string que o navegador entende
}


function iniciarCadastro(){
  const form = document.getElementById('form-cadastro');
  const lista = document.getElementById('lista-cadastros');
  const secaoLista = document.getElementById('secao-cadastros');
  const botaoVoltar = document.getElementById('botao-voltar');
  const botaoVer = document.getElementById('botao-ver-cadastros');
  const output = document.getElementById('saida-json');

  let cadastros = lerStorage('cadastros_grêmio', []);
// aqui e uma das partes onde eu mostro o valor daquela function la pq tipo se tu n entendeu essa function le tudo 
// dentro do cadastro e isso facilita pra krlhhhhh 
 form.addEventListener('submit', e => {
  e.preventDefault(); // primeiro, a gente impede que a página recarregue sozinho quando apertar "Cadastrar"
  
  // Criamos um objeto com os valores que o usuário digitou no formulário
  const novoCadastro = {
    nome: form.nome.value,       // pega o valor digitado no input 'nome'
    email: form.email.value,     // pega o valor digitado no input 'email'
    telefone: form.telefone.value, // pega o telefone
    idade: form.idade.value,     // pega a idade
    turma: form.turma.value,     // pega a turma
    esporte: form.esporte.value, // pega o esporte favorito
    novidades: form.novidades.value // pega a escolha do usuário sobre receber novidades
  };
  
  // Aqui a gente coloca esse objeto no array que já temos dos cadastros
  cadastros.push(novoCadastro);

  // Depois a gente salva tudo no localStorage, pra não perder mesmo que feche o navegador
  salvarStorage('cadastros_grêmio', cadastros);

  // Limpamos o formulário, pra deixar vazio e pronto pra novo cadastro
  form.reset();

  // Mostramos um alert só pra avisar que o cadastro deu certo
  alert("Cadastro salvo!");
});
// blz acho que outra coisa que talvez vcs n tao mt acosumado a ver e o hidden bom vou explica da maneira que eu entedi
// 
  botaoVer.addEventListener('click', ()=>{
    lista.innerHTML = cadastros.map(c=>`<li>${c.nome} (${c.email})</li>`).join("");
    secaoLista.hidden = false;
    form.hidden = true;
    output.hidden = false;
    output.textContent = JSON.stringify(cadastros, null, 2);
  });

  botaoVoltar.addEventListener('click', ()=>{
    secaoLista.hidden = true;
    form.hidden = false;
    output.hidden = true;
  });
}

function iniciarGaleria(){
  const input = document.getElementById('arquivo-imagem');
  const botaoAdicionar = document.getElementById('botao-adicionar-imagem');
  const galeria = document.getElementById('galeria');
  let imagens = lerStorage('imagens_grêmio', []);

  function renderizar(){
    if(imagens.length === 0){
      galeria.innerHTML = "<p>Nenhuma imagem enviada.</p>";
      return;
    }
    galeria.innerHTML = imagens.map(src=>`<img src="${src}" class="imagem-galeria">`).join("");
  }
  renderizar();

  botaoAdicionar.addEventListener('click', ()=>{
    const arquivo = input.files[0];
    if(!arquivo) return;

    const leitor = new FileReader();
    leitor.onload = e=>{
      imagens.push(e.target.result);
      salvarStorage('imagens_grêmio', imagens);
      renderizar();
    };
    leitor.readAsDataURL(arquivo);
  });
}

function iniciarAgenda(){
  const form = document.getElementById('form-evento');
  const lista = document.getElementById('lista-eventos');
  const botaoLimpar = document.getElementById('botao-limpar-eventos');
  let eventos = lerStorage('eventos_grêmio', []);
function renderizar() {
  // Primeiro, a gente checa se não tem nenhum evento cadastrado
  if(eventos.length === 0){
    // Se o array estiver vazio, mostramos uma mensagem na lista
    lista.innerHTML = "<li>Nenhum evento cadastrado.</li>";
    return; // e saímos da função, nada mais precisa ser feito
  }

  // Se houver eventos, a gente cria o HTML de cada um
  lista.innerHTML = eventos.map(ev => `
    <li>
      <strong>${ev.titulo}</strong> - ${new Date(ev.data).toLocaleString()} <br>
      ${ev.descricao} <em>(${ev.local})</em>
    </li>
  `).join(""); 
  // O map transforma cada objeto do array 'eventos' em um <li> com título, data, descrição e local
  // O join("") transforma o array de strings em uma única string, que pode ser colocada no innerHTML
}
  renderizar();

  form.addEventListener('submit', e=>{
    e.preventDefault();

    const novoEvento = {
      titulo: form['titulo-evento'].value,
      descricao: form['descricao-evento'].value,
      data: form['data-evento'].value,
      local: form['local-evento'].value
    };

    eventos.push(novoEvento);
    salvarStorage('eventos_grêmio', eventos);
    renderizar();
    form.reset();
  });

  botaoLimpar.addEventListener('click', ()=>{
    if(confirm("Tem certeza que deseja apagar todos os eventos?")){
      eventos = [];
      salvarStorage('eventos_grêmio', eventos);
      renderizar();
    }
  });
}
