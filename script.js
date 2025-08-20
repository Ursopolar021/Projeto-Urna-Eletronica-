let seuVotoPara = document.querySelector('.d-1-1 span');
let cargo = document.querySelector('.d-1-2 span');
let descricao = document.querySelector('.d-1-4');
let aviso = document.querySelector('.d-2');
let lateral = document.querySelector('.d-1-right');
let numeros = document.querySelector('.d-1-3');

let etapaAtual = 0;
let numero = '';
let votoBranco = false;
let votos = [];

function comecarEtapa(){
    let etapa = etapas[etapaAtual];

    let numeroHtml = '';
    votoBranco = false;
    numero = '';

    for(let i = 0; i < etapa.numeros; i++){
        if(i === 0){
            numeroHtml += '<div class="numero pisca"></div>';
        }else{
            numeroHtml += '<div class="numero"></div>';
        }
    }

    seuVotoPara.style.display = 'none';
    cargo.innerHTML = etapa.titulo;
    descricao.innerHTML = '';
    aviso.style.display = 'none';
    lateral.innerHTML = '';
    numeros.innerHTML = numeroHtml;
}
function atualizaInterface(){
    let etapa = etapas[etapaAtual];
    let candidatos = etapa.candidatos.filter((item)=>{
        if(item.numero === numero){
            return true;
        }else{
            return false;
        }
    });
    if(candidatos.length > 0){
        seuVotoPara.style.display = 'block';

        let info = `${candidatos[0].nome} - ${candidatos[0].partido}`

        if(candidatos[0].vice){
            info += `<br>Vice: ${candidatos[0].vice}`;
        }
        descricao.innerHTML = info;
        aviso.style.display = 'block';
        lateral.innerHTML = '';

        let fotosHtml = ''
        for(let i in candidatos[0].fotos){
            if(candidatos[0].fotos[i].small){
                fotosHtml += `<div class="d-1-image small"><img src="images/${candidatos[0].fotos[i].url}" alt="${candidatos[0].fotos[i].legenda}">${candidatos[0].fotos[i].legenda}</div>`
            }else{
                fotosHtml += `<div class="d-1-image"><img src="images/${candidatos[0].fotos[i].url}" alt="${candidatos[0].fotos[i].legenda}">${candidatos[0].fotos[i].legenda}</div>`
            }
        }
        lateral.innerHTML = fotosHtml;
    }else{
        seuVotoPara.style.display = 'block';
        descricao.innerHTML = '<div class="aviso-grande pisca">VOTO NULO</div>';
        aviso.style.display = 'block';
    }

}
function clicou(n){
    let elNumero = document.querySelector('.numero.pisca');
    if(elNumero !== null){
        elNumero.innerHTML = n;
        numero = `${numero}${n}`;

        elNumero.classList.remove('pisca');
        if(elNumero.nextElementSibling !== null){
            elNumero.nextElementSibling.classList.add('pisca');
        }else{
            atualizaInterface();
        }
    }
}

function branco(){
    numero = '';
    votoBranco = true;

    seuVotoPara.style.display = 'block';
    descricao.innerHTML = '<div class="aviso-grande pisca">VOTO EM BRANCO</div>';
    aviso.style.display = 'block';
    numeros.innerHTML = '';
    lateral.innerHTML = '';
}
function corrige(){
    comecarEtapa();

}   
function confirma(){
    let etapa = etapas[etapaAtual];
    
    let votoConfirmado = false;


    if(votoBranco === true){
        votoConfirmado = true;
        votos.push({
            etapa: etapa.titulo,
            voto: 'branco'
        });
    } else if(numero.length === etapas[etapaAtual].numeros){
        votoConfirmado = true;
        votos.push({
            etapa: etapa.titulo,
            voto: numero
        });
    }
    if(votoConfirmado){
        etapaAtual ++;
        if(etapas[etapaAtual] !== undefined){
            comecarEtapa();
        }else{
            document.querySelector('.display').innerHTML = '<div class="aviso-gigante pisca">FIM</div>';
        }
    }
}
function mostrarTabelaCandidatos() {
    let html = '<table border="1" cellpadding="5"><tr><th>Cargo</th><th>Número</th><th>Nome</th><th>Partido</th><th>Vice</th></tr>';
    etapas.forEach(etapa => {
        etapa.candidatos.forEach(candidato => {
            html += `<tr>
                <td>${etapa.titulo}</td>
                <td>${candidato.numero}</td>
                <td>${candidato.nome}</td>
                <td>${candidato.partido}</td>
                <td>${candidato.vice ? candidato.vice : '-'}</td>
            </tr>`;
        });
    });
    html += '</table>';
    document.getElementById('tabela-candidatos').innerHTML = html;
}

mostrarTabelaCandidatos();
comecarEtapa();