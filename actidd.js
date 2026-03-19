const btnCargar = document.getElementById("btnCargar");
const menu = document.getElementById("menu");
const divPostsUsuarios = document.getElementById("div-posts-usuarios");

btnCargar.addEventListener("click", () => {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(usuarios => {
            menu.innerHTML = '<option value="">-- Seleccione un usuario --</option>';
            usuarios.forEach(usuario => {
                menu.innerHTML += `<option value="${usuario.id}">${usuario.name}</option>`;
            });
            alert("Usuarios cargados correctamente");
        });
});

menu.addEventListener("change", () => {
    const userId = menu.value;
    if (!userId) {
        divPostsUsuarios.innerHTML = "";
        return;
    }

    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
        .then(res => res.json())
        .then(posts => {
            divPostsUsuarios.innerHTML = ""; 

            posts.forEach(post => {
                divPostsUsuarios.innerHTML += `
                <div class="col-md-6 mb-4">
                    <div class="card h-100 shadow-sm">
                        <div class="card-header bg-dark text-white">Post ID: ${post.id}</div>
                        <div class="card-body">
                            <h5 class="card-title text-uppercase fw-bold" style="font-size: 1rem;">${post.title}</h5>
                            <p class="card-text">${post.body}</p>
                            
                            <div class="btn-group w-100 mb-3">
                                <button onclick="verComments(${post.id})" class="btn btn-primary btn-sm">Ver</button>
                                <button onclick="ocultarComments(${post.id})" class="btn btn-secondary btn-sm">Ocultar</button>
                                <button onclick="mostrarFormulario(${post.id})" class="btn btn-success btn-sm">Nuevo</button>
                            </div>

                            <div id="form${post.id}" class="d-none border p-2 rounded mb-2 bg-light">
                                <input type="email" id="email${post.id}" class="form-control form-control-sm mb-1" placeholder="Tu email">
                                <textarea id="text${post.id}" class="form-control form-control-sm mb-1" placeholder="Tu comentario"></textarea>
                                <button onclick="enviarComentario(${post.id})" class="btn btn-dark btn-sm w-100">Enviar Comentario</button>
                            </div>
                            
                            <div id="comm${post.id}"></div>
                        </div>
                    </div>
                </div>`;
            });
        });
});

function verComments(postId) {
    const contenedor = document.getElementById(`comm${postId}`);
    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
        .then(res => res.json())
        .then(comments => {
            let html = '<ul class="list-group list-group-flush border-top" id="lista'+postId+'">';
            comments.forEach(c => {
                html += `<li class="list-group-item" style="font-size: 0.8rem;"><strong>${c.email}:</strong> ${c.body}</li>`;
            });
            html += '</ul>';
            contenedor.innerHTML = html;
        });
}

function ocultarComments(postId) {
    document.getElementById(`comm${postId}`).innerHTML = "";
    document.getElementById(`form${postId}`).classList.add("d-none");
}

function mostrarFormulario(postId) {
    const form = document.getElementById(`form${postId}`);
    form.classList.toggle("d-none");
}

function enviarComentario(postId) {
    const email = document.getElementById(`email${postId}`).value;
    const body = document.getElementById(`text${postId}`).value;
    const lista = document.getElementById(`lista${postId}`);

    if(!email || !body) {
        alert("Por favor llena todos los campos");
        return;
    }

    fetch('https://jsonplaceholder.typicode.com/comments', {
        method: 'POST',
        body: JSON.stringify({
            postId: postId,
            email: email,
            body: body
        }),
        headers: { 'Content-type': 'application/json; charset=UTF-8' }
    })
    .then(res => res.json())
    .then(nuevoComentario => {
        if (lista) {
            lista.innerHTML += `<li class="list-group-item bg-warning-subtle" style="font-size: 0.8rem;"><strong>${nuevoComentario.email}:</strong> ${nuevoComentario.body}</li>`;
            alert("Comentario simulado y agregado al final");
            document.getElementById(`email${postId}`).value = "";
            document.getElementById(`text${postId}`).value = "";
        } else {
            alert("Primero pulsa 'Ver' para que se cargue la lista y pueda agregar el tuyo abajo");
        }
    });
}

window.verComments = verComments;
window.ocultarComments = ocultarComments;
window.mostrarFormulario = mostrarFormulario;
window.enviarComentario = enviarComentario;
