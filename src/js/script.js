const titulo = document.getElementById("titulo");
titulo.innerText ="Escola X";
titulo.style.color="blue";

const alunos = [
    { nome: "Ana", nota: 8.5, frequencia: 90 },
    { nome: "Beto", nota: 5.0, frequencia: 80 },
    { nome: "Carlos", nota: 9.0, frequencia: 60 },
    { nome: "Daniela", nota: 7.5, frequencia: 85 }
];

const mostrarTotal = document.getElementById("lista-aprovados");

function notaAlunos(lista){
    const htmlAlunos = lista.map(aluno => `
        <div class="card">
            <h3>${aluno.nome}</h3>
            <p>Nota: ${aluno.nota}</p>
            <p>Frequência: ${aluno.frequencia}%</p>
        </div>
    `).join("");

    mostrarTotal.innerHTML = htmlAlunos;
}

function filtrarAlunos(){
    const aprovados = alunos.filter(aluno => 
        aluno.nota >= 7 && aluno.frequencia >= 75
    );

    notaAlunos(aprovados);
}