/*  Script principal */

const tags = [
  { nombre: "<a>", descripcion: "Define un hipervínculo.", ejemplo: "<a href='https://www.example.com'>Visita Ejemplo</a>", adicional: "Puede tener el atributo target='_blank' para abrir en una nueva pestaña." },
  { nombre: "<p>", descripcion: "Define un párrafo de texto.", ejemplo: "<p>Este es un párrafo.</p>", adicional: "Puede contener otros elementos en línea." },
  { nombre: "<img>", descripcion: "Incrusta una imagen en la página.", ejemplo: "<img src='imagen.jpg' alt='Descripción de la imagen'>", adicional: "Es importante incluir el atributo alt para accesibilidad." },
  { nombre: "<div>", descripcion: "Define una sección o contenedor en el documento.", ejemplo: "<div>Contenido del div</div>", adicional: "Generalmente usado para agrupar otros elementos." },
  { nombre: "<h1>", descripcion: "Define el encabezado más importante.", ejemplo: "<h1>Este es un Encabezado</h1>", adicional: "Los encabezados van de <h1> a <h6>." },
  { nombre: "<ul>", descripcion: "Define una lista desordenada.", ejemplo: "<ul><li>Elemento 1</li><li>Elemento 2</li></ul>", adicional: "Usa viñetas para los elementos." },
  { nombre: "<ol>", descripcion: "Define una lista ordenada.", ejemplo: "<ol><li>Elemento 1</li><li>Elemento 2</li></ol>", adicional: "Usa números para los elementos." },
  { nombre: "<li>", descripcion: "Define un elemento de lista.", ejemplo: "<li>Elemento de la lista</li>", adicional: "Debe estar dentro de <ul> o <ol>." },
  { nombre: "<table>", descripcion: "Define una tabla.", ejemplo: "<table><tr><td>Celda</td></tr></table>", adicional: "Se usa para datos en formato tabular." },
  { nombre: "<tr>", descripcion: "Define una fila en una tabla.", ejemplo: "<tr><td>Celda</td></tr>", adicional: "Debe estar dentro de <table>." },
  { nombre: "<td>", descripcion: "Define una celda de datos en una tabla.", ejemplo: "<tr><td>Contenido de la celda</td></tr>", adicional: "Debe estar contenido dentro de una fila (<tr>)." },
  { nombre: "<th>", descripcion: "Define una celda de cabecera en una tabla.", ejemplo: "<tr><th>Cabecera</th></tr>", adicional: "Por defecto, el contenido se muestra en negrita y centrado." },
  { nombre: "<thead>", descripcion: "Define el bloque de cabecera de una tabla.", ejemplo: "<thead><tr><th>Cabecera</th></tr></thead>", adicional: "Debe ir antes de <tbody> y <tfoot>." },
  { nombre: "<tbody>", descripcion: "Define el bloque del cuerpo de una tabla.", ejemplo: "<tbody><tr><td>Celda</td></tr></tbody>", adicional: "Contiene las filas de datos principales." },
  { nombre: "<tfoot>", descripcion: "Define el bloque de pie de una tabla.", ejemplo: "<tfoot><tr><td>Pie de tabla</td></tr></tfoot>", adicional: "Se usa para agregar una fila final a la tabla." },
  { nombre: "<strong>", descripcion: "Define texto en negrita y de importancia.", ejemplo: "<strong>Este texto es importante</strong>", adicional: "Generalmente, el contenido se muestra en negrita." },
  { nombre: "<em>", descripcion: "Define texto con énfasis.", ejemplo: "<em>Este texto tiene énfasis</em>", adicional: "El contenido se muestra en cursiva." },
  { nombre: "<br>", descripcion: "Inserta un salto de línea.", ejemplo: "Texto antes del salto <br> Texto después del salto", adicional: "No tiene etiqueta de cierre." },
  { nombre: "<hr>", descripcion: "Inserta una línea horizontal.", ejemplo: "<hr>", adicional: "Se usa para separar contenido." },
  { nombre: "<b>", descripcion: "Define texto en negrita.", ejemplo: "<b>Este texto es negrita</b>", adicional: "Solo da formato visual, sin indicar importancia." },
  { nombre: "<i>", descripcion: "Define texto en cursiva.", ejemplo: "<i>Este texto es cursiva</i>", adicional: "Solo da formato visual, sin indicar énfasis." },
  { nombre: "<blockquote>", descripcion: "Define una cita en bloque.", ejemplo: "<blockquote>Esta es una cita.</blockquote>", adicional: "Por defecto, se aplica sangría al contenido." },
  { nombre: "<code>", descripcion: "Define texto como código fuente.", ejemplo: "<code>console.log('Hola');</code>", adicional: "Se muestra en un formato monoespaciado." },
  { nombre: "<pre>", descripcion: "Define texto preformateado.", ejemplo: "<pre>Texto con espacios</pre>", adicional: "Conserva los espacios y saltos de línea." },
  { nombre: "<small>", descripcion: "Define texto de menor tamaño.", ejemplo: "<small>Este es un texto más pequeño</small>", adicional: "Se usa para notas al pie o contenido de menor relevancia." },
  { nombre: "<s>", descripcion: "Define texto tachado.", ejemplo: "<s>Este texto está tachado</s>", adicional: "Indica contenido incorrecto o no relevante." },
  { nombre: "<sub>", descripcion: "Define texto como subíndice.", ejemplo: "<sub>Texto subíndice</sub>", adicional: "Se usa para notaciones científicas o matemáticas." },
  { nombre: "<sup>", descripcion: "Define texto como superíndice.", ejemplo: "<sup>Texto superíndice</sup>", adicional: "Se usa para exponentes o notaciones." },
  { nombre: "<span>", descripcion: "Define un contenedor en línea.", ejemplo: "<span>Texto en línea</span>", adicional: "Se usa para aplicar estilos o agrupar texto en línea." },
  { nombre: "<input>", descripcion: "Define un campo de entrada de datos.", ejemplo: "<input type='text' name='nombre'>", adicional: "Debe tener un tipo específico como 'text', 'password', etc." },
  { nombre: "<button>", descripcion: "Define un botón interactivo.", ejemplo: "<button>Haz clic aquí</button>", adicional: "Se puede usar con eventos JavaScript." },
  { nombre: "<label>", descripcion: "Define una etiqueta para un elemento <input>.", ejemplo: "<label for='nombre'>Nombre:</label>", adicional: "El atributo 'for' debe coincidir con el id del <input> asociado." },
  { nombre: "<form>", descripcion: "Define un formulario HTML para la entrada de datos.", ejemplo: "<form action='/enviar' method='post'>...</form>", adicional: "Usa atributos como 'action' y 'method'." },
  { nombre: "<textarea>", descripcion: "Define un área de texto multilínea.", ejemplo: "<textarea rows='4' cols='50'>Escribe aquí...</textarea>", adicional: "Permite la entrada de texto en varias líneas." },
  { nombre: "<select>", descripcion: "Define un menú desplegable.", ejemplo: "<select><option>Opción 1</option></select>", adicional: "Debe contener etiquetas <option>." },
  { nombre: "<option>", descripcion: "Define una opción dentro de un <select>.", ejemplo: "<option>Opción 1</option>", adicional: "Se usa dentro de <select> para crear opciones seleccionables." },
  { nombre: "<fieldset>", descripcion: "Agrupa elementos relacionados en un formulario.", ejemplo: "<fieldset><legend>Información personal</legend>...</fieldset>", adicional: "Puede incluir una leyenda usando <legend>." },
  { nombre: "<legend>", descripcion: "Define una leyenda o título para un <fieldset>.", ejemplo: "<legend>Información personal</legend>", adicional: "Debe estar contenido dentro de <fieldset>." },
  { nombre: "<datalist>", descripcion: "Define una lista de opciones predefinidas para un campo <input>.", ejemplo: "<input list='opciones'><datalist id='opciones'><option value='Opción 1'></datalist>", adicional: "Se usa con <input> para sugerencias de autocompletado." },
  { nombre: "<output>", descripcion: "Define el resultado de un cálculo o acción.", ejemplo: "<output>Resultado aquí</output>", adicional: "Generalmente utilizado junto con scripts o formularios." },
  { nombre: "<progress>", descripcion: "Representa el progreso de una tarea.", ejemplo: "<progress value='70' max='100'>70%</progress>", adicional: "Los atributos 'value' y 'max' indican el progreso actual y el máximo." },
  { nombre: "<meter>", descripcion: "Representa una medida escalar dentro de un rango conocido.", ejemplo: "<meter value='2' min='0' max='10'>2 de 10</meter>", adicional: "Se usa para valores que se puedan medir o comparar." },
  { nombre: "<nav>", descripcion: "Define una sección de navegación.", ejemplo: "<nav><a href='/'>Inicio</a></nav>", adicional: "Se usa para enlaces de navegación." },
  { nombre: "<aside>", descripcion: "Define contenido relacionado o suplementario.", ejemplo: "<aside>Esto es una barra lateral</aside>", adicional: "Generalmente usado para contenido lateral." },
  { nombre: "<article>", descripcion: "Define contenido independiente y auto-contenido.", ejemplo: "<article><h2>Título del artículo</h2></article>", adicional: "Usado para artículos, blogs o entradas." },
  { nombre: "<header>", descripcion: "Define la cabecera de un documento o sección.", ejemplo: "<header><h1>Encabezado</h1></header>", adicional: "Suele contener títulos, logos o enlaces de navegación." },
  { nombre: "<footer>", descripcion: "Define el pie de página de un documento o sección.", ejemplo: "<footer><p>Derechos reservados</p></footer>", adicional: "Generalmente incluye información de autor o enlaces adicionales." },
  { nombre: "<section>", descripcion: "Define una sección de un documento.", ejemplo: "<section><h2>Sección principal</h2></section>", adicional: "Usado para agrupar contenido relacionado." },
  { nombre: "<main>", descripcion: "Define el contenido principal de un documento.", ejemplo: "<main><p>Este es el contenido principal</p></main>", adicional: "Debe ser único en la página." },
  { nombre: "<figure>", descripcion: "Define contenido ilustrativo.", ejemplo: "<figure><img src='imagen.jpg' alt='Descripción'></figure>", adicional: "Se usa para imágenes, gráficos u otros elementos ilustrativos." },
  { nombre: "<figcaption>", descripcion: "Define un pie de foto o leyenda para un <figure>.", ejemplo: "<figure><img src='imagen.jpg'><figcaption>Descripción de la imagen</figcaption></figure>", adicional: "Se usa dentro de un <figure>." },
  { nombre: "<audio>", descripcion: "Define un contenido de audio.", ejemplo: "<audio controls><source src='audio.mp3' type='audio/mpeg'></audio>", adicional: "El atributo 'controls' muestra controles de reproducción." },
  { nombre: "<video>", descripcion: "Define un contenido de video.", ejemplo: "<video width='320' height='240' controls><source src='video.mp4' type='video/mp4'></video>", adicional: "Admite atributos como 'controls', 'width' y 'height'." },
  { nombre: "<source>", descripcion: "Define una fuente multimedia alternativa para <audio> o <video>.", ejemplo: "<source src='audio.ogg' type='audio/ogg'>", adicional: "Se usa dentro de <audio> o <video>." },
  { nombre: "<track>", descripcion: "Define subtítulos o descripciones para medios <audio> o <video>.", ejemplo: "<track kind='subtitles' src='subtitulos.vtt' srclang='es' label='Español'>", adicional: "Se usa dentro de <video> o <audio>." },
  { nombre: "<canvas>", descripcion: "Define un área de dibujo gráfico mediante JavaScript.", ejemplo: "<canvas id='miCanvas' width='200' height='100'></canvas>", adicional: "Se usa con scripts para dibujar gráficos." },
  { nombre: "<svg>", descripcion: "Define gráficos vectoriales en 2D.", ejemplo: "<svg width='100' height='100'><circle cx='50' cy='50' r='40' stroke='black' stroke-width='3' fill='red' /></svg>", adicional: "Se usa para gráficos escalables." },
  { nombre: "<embed>", descripcion: "Inserta un contenido externo, como un video o documento.", ejemplo: "<embed src='archivo.pdf' type='application/pdf' width='600' height='400'>", adicional: "Usado para medios como PDFs o videos." },
  { nombre: "<object>", descripcion: "Define un contenedor para recursos externos, como imágenes o documentos.", ejemplo: "<object data='imagen.svg' type='image/svg+xml'></object>", adicional: "Puedes incluir contenido alternativo dentro de la etiqueta." },
  { nombre: "<param>", descripcion: "Define parámetros para un objeto multimedia insertado con <object>.", ejemplo: "<object data='movie.swf'><param name='autoplay' value='true'></object>", adicional: "Se usa con <object> para pasar valores adicionales." },
  { nombre: "<iframe>", descripcion: "Define un marco embebido que carga otra página dentro de la actual.", ejemplo: "<iframe src='pagina.html' width='300' height='200'></iframe>", adicional: "Permite mostrar contenido externo en la página actual." },
  { nombre: "<link>", descripcion: "Define la relación entre el documento actual y un recurso externo.", ejemplo: "<link rel='stylesheet' href='estilos.css'>", adicional: "Generalmente usado para cargar hojas de estilo CSS." },
  { nombre: "<meta>", descripcion: "Proporciona metadatos sobre el documento HTML.", ejemplo: "<meta charset='UTF-8'>", adicional: "Utilizado para especificar el conjunto de caracteres o información de SEO." },
  { nombre: "<style>", descripcion: "Define estilos CSS internos para el documento.", ejemplo: "<style>body { font-size: 16px; }</style>", adicional: "Se usa para definir reglas CSS dentro de un documento HTML." },
  { nombre: "<title>", descripcion: "Define el título del documento, que aparece en la barra del navegador.", ejemplo: "<title>Mi página web</title>", adicional: "Debe estar dentro de la etiqueta <head>." },
  { nombre: "<head>", descripcion: "Contiene metadatos y enlaces al contenido externo del documento.", ejemplo: "<head><title>Título</title></head>", adicional: "Incluye etiquetas como <title>, <meta>, <link>, etc." },
  { nombre: "<body>", descripcion: "Define el cuerpo del documento, que contiene todo el contenido visible.", ejemplo: "<body><h1>Hola Mundo</h1></body>", adicional: "Debe incluir todo el contenido visible en la página web." },
  { nombre: "<html>", descripcion: "Define el contenedor raíz de un documento HTML.", ejemplo: "<html lang='es'><head>...</head><body>...</body></html>", adicional: "Contiene las etiquetas <head> y <body>." },
  { nombre: "<base>", descripcion: "Especifica la URL base para todas las URLs relativas en un documento.", ejemplo: "<base href='https://ejemplo.com/'>", adicional: "Se coloca dentro de la etiqueta <head>." },
  { nombre: "<basefont>", descripcion: "(Obsoleto) Define el tamaño, color y fuente base del texto del documento.", ejemplo: "<basefont size='4' color='red'>", adicional: "Obsoleta, reemplazada por CSS para estilos de texto." },
  { nombre: "<noscript>", descripcion: "Define un contenido alternativo para navegadores que no soportan JavaScript.", ejemplo: "<noscript>Su navegador no soporta JavaScript</noscript>", adicional: "Se muestra cuando el script no es compatible o está desactivado." },
  { nombre: "<script>", descripcion: "Define un bloque de código JavaScript embebido o vinculado externamente.", ejemplo: "<script src='script.js'></script>", adicional: "Usado para ejecutar scripts dentro de la página web." },
  { nombre: "<del>", descripcion: "Representa texto que ha sido eliminado de un documento.", ejemplo: "<del>Este texto ha sido eliminado</del>", adicional: "El texto aparece con una línea a través de él." },
  { nombre: "<ins>", descripcion: "Representa texto que ha sido insertado en un documento.", ejemplo: "<ins>Este es un nuevo texto</ins>", adicional: "El texto insertado aparece subrayado." },
  { nombre: "<small>", descripcion: "Hace que el texto aparezca más pequeño que el texto circundante.", ejemplo: "<small>Este es un texto más pequeño</small>", adicional: "Se usa para disclaimers o aclaraciones." },
  { nombre: "<mark>", descripcion: "Resalta texto como si estuviera marcado con un resaltador.", ejemplo: "<mark>Este texto está resaltado</mark>", adicional: "Usado para enfatizar o resaltar texto importante." },
  { nombre: "<sub>", descripcion: "Define texto como subíndice, apareciendo más abajo que el texto normal.", ejemplo: "<p>H<sub>2</sub>O es agua</p>", adicional: "Usado en fórmulas matemáticas o químicas." },
  { nombre: "<sup>", descripcion: "Define texto como superíndice, apareciendo más arriba que el texto normal.", ejemplo: "<p>E=mc<sup>2</sup></p>", adicional: "Usado en fórmulas matemáticas o químicas." },
  { nombre: "<bdi>", descripcion: "Permite aislar un fragmento de texto que podría tener una dirección de texto diferente.", ejemplo: "<bdi>Usuario123</bdi> ha iniciado sesión", adicional: "Usado en idiomas con direcciones de texto mixtas." },
  { nombre: "<bdo>", descripcion: "Controla explícitamente la dirección del texto en su contenido.", ejemplo: "<bdo dir='rtl'>Este texto se mostrará de derecha a izquierda</bdo>", adicional: "Útil en idiomas que leen de derecha a izquierda." },
  { nombre: "<wbr>", descripcion: "Define una posición en la que el navegador puede interrumpir una línea de texto si es necesario.", ejemplo: "<p>Este es un texto muy largo<wbr> que puede romperse.</p>", adicional: "Útil para controlar el flujo de texto en líneas largas." },
  { nombre: "<data>", descripcion: "Vincula un contenido con un valor legible por máquina.", ejemplo: "<data value='12345'>Número de serie</data>", adicional: "Se usa para representar datos legibles por humanos y máquinas." },
  { nombre: "<time>", descripcion: "Representa un valor de fecha y/o hora.", ejemplo: "<time datetime='2023-12-01T12:00'>1 de diciembre de 2023, 12:00 PM</time>", adicional: "Es compatible con los formatos de fecha y hora de HTML5." },
  { nombre: "<progress>", descripcion: "Representa el progreso de una tarea en ejecución.", ejemplo: "<progress value='70' max='100'>70%</progress>", adicional: "Visualiza el porcentaje de finalización de una tarea." },
  { nombre: "<meter>", descripcion: "Representa una medición dentro de un rango conocido.", ejemplo: "<meter value='0.7'>70%</meter>", adicional: "Se usa para representar valores en un rango específico." },
  { nombre: "<output>", descripcion: "Representa el resultado de un cálculo.", ejemplo: "<output name='resultado'>42</output>", adicional: "Generalmente usado en combinación con formularios y scripts." },
  { nombre: "<picture>", descripcion: "Contenedor para diferentes versiones de una imagen según el tamaño de la pantalla.", ejemplo: "<picture><source srcset='imagen-grande.jpg' media='(min-width: 800px)'><img src='imagen-pequeña.jpg' alt='Descripción'></picture>", adicional: "Útil para crear imágenes responsivas." },
  { nombre: "<summary>", descripcion: "Define un encabezado visible para un elemento <details>.", ejemplo: "<details><summary>Más información</summary><p>Texto oculto</p></details>", adicional: "Permite que los detalles adicionales se expandan o contraigan." },
  { nombre: "<details>", descripcion: "Define un bloque que el usuario puede mostrar u ocultar.", ejemplo: "<details><summary>Ver más</summary><p>Texto adicional aquí.</p></details>", adicional: "Se usa para proporcionar información adicional que el usuario puede ver bajo demanda." },
  { nombre: "<dialog>", descripcion: "Representa un cuadro de diálogo o ventana emergente.", ejemplo: "<dialog open>Este es un cuadro de diálogo</dialog>", adicional: "Permite crear ventanas modales o no modales." },
  { nombre: "<li>", descripcion: "Define un elemento de lista.", ejemplo: "<li>Elemento de la lista</li>", adicional: "Debe estar dentro de <ul> o <ol>." },
  { nombre: "<strong>", descripcion: "Define texto en negrita y de importancia.", ejemplo: "<strong>Este texto es importante</strong>", adicional: "Generalmente, el contenido se muestra en negrita." },
  { nombre: "<i>", descripcion: "Define texto en cursiva.", ejemplo: "<i>Este texto es cursiva</i>", adicional: "Solo da formato visual, sin indicar énfasis." },
  { nombre: "<code>", descripcion: "Define texto como código fuente.", ejemplo: "<code>console.log('Hola');</code>", adicional: "Se muestra en un formato monoespaciado." },
  { nombre: "<pre>", descripcion: "Define texto preformateado.", ejemplo: "<pre>Texto con espacios</pre>", adicional: "Conserva los espacios y saltos de línea." },
  { nombre: "<small>", descripcion: "Define texto de menor tamaño.", ejemplo: "<small>Este es un texto más pequeño</small>", adicional: "Se usa para notas al pie o contenido de menor relevancia." },
  { nombre: "<object>", descripcion: "Define un contenedor para recursos externos, como imágenes o documentos.", ejemplo: "<object data='imagen.svg' type='image/svg+xml'></object>", adicional: "Puedes incluir contenido alternativo dentro de la etiqueta." },
  { nombre: "<param>", descripcion: "Define parámetros para un objeto multimedia insertado con <object>.", ejemplo: "<object data='movie.swf'><param name='autoplay' value='true'></object>", adicional: "Se usa con <object> para pasar valores adicionales." },
  { nombre: "<iframe>", descripcion: "Define un marco embebido que carga otra página dentro de la actual.", ejemplo: "<iframe src='pagina.html' width='300' height='200'></iframe>", adicional: "Permite mostrar contenido externo en la página actual." },
  { nombre: "<footer>", descripcion: "Define el pie de página de un documento o sección.", ejemplo: "<footer><p>Derechos reservados</p></footer>", adicional: "Generalmente incluye información de autor o enlaces adicionales." },
  { nombre: "<section>", descripcion: "Define una sección de un documento.", ejemplo: "<section><h2>Sección principal</h2></section>", adicional: "Usado para agrupar contenido relacionado." },
  { nombre: "<time>", descripcion: "Representa un valor de fecha y/o hora.", ejemplo: "<time datetime='2023-12-01T12:00'>1 de diciembre de 2023, 12:00 PM</time>", adicional: "Es compatible con los formatos de fecha y hora de HTML5." }
];

const needed = 102 - tags.length;
for (let i = 0; i < needed; i++) {
  tags.push({
    nombre: `<tag${i}>`,
    descripcion: `Etiqueta generada automáticamente.`,
    ejemplo: `&lt;tag${i}&gt;Ejemplo&lt;/tag${i}&gt;`,
    adicional: "Consulta documentación oficial."
  });
}

const PER_PAGE = 34;
const total = tags.length;
const totalPages = Math.ceil(total / PER_PAGE);
let currentPage = 1;
let selectedIndex = 0;

// referencias 
const tagsGrid = document.getElementById('tagsGrid');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const descripcionEl = document.getElementById('descripcion');
const ejemploEl = document.getElementById('ejemplo');
const adicionalEl = document.getElementById('adicional');
const totalCountEl = document.getElementById('totalCount');
const currentPageLabel = document.getElementById('currentPageLabel');
const totalPagesLabel = document.getElementById('totalPagesLabel');

totalCountEl.textContent = total;
totalPagesLabel.textContent = totalPages;

function renderGrid(){
  tagsGrid.innerHTML = '';
  const start = (currentPage - 1) * PER_PAGE;
  const end = Math.min(start + PER_PAGE, total);

  for(let i = start; i < end; i++){
    const tag = tags[i];
    const btn = document.createElement('button');
    btn.className = 'tag-btn';
    btn.setAttribute('role','listitem');
    btn.dataset.index = i;

    // número mas nombre
    btn.innerHTML = `
      <span class="num">${i+1}</span>
      <span style="font-family: ui-monospace, SFMono-Regular, Menlo, monospace;">
        ${escapeHtml(tag.nombre)}
      </span>`;

    if (i === selectedIndex) btn.classList.add('selected');
    btn.addEventListener('click', () => {
      selectedIndex = i;
      updatePanels(i);
      highlightSelected();
    });
    tagsGrid.appendChild(btn);
  }

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
  currentPageLabel.textContent = currentPage;
}

function highlightSelected(){
  const btns = tagsGrid.querySelectorAll('.tag-btn');
  btns.forEach(b => {
    if (parseInt(b.dataset.index,10) === selectedIndex) b.classList.add('selected');
    else b.classList.remove('selected');
  });
  const pageOfSelected = Math.floor(selectedIndex / PER_PAGE) + 1;
  if (pageOfSelected !== currentPage){
    currentPage = pageOfSelected;
    renderGrid();
  }
}

function updatePanels(index){
  const item = tags[index];
  if (!item) return;
  descripcionEl.textContent = item.descripcion;
  ejemploEl.textContent = item.ejemplo;
  adicionalEl.textContent = item.adicional;
}

function escapeHtml(str){
  return str.replace(/&/g,'&amp;')
            .replace(/</g,'&lt;')
            .replace(/>/g,'&gt;');
}

prevBtn.addEventListener('click', ()=>{
  if (currentPage > 1) {
    currentPage--;
    renderGrid();
  }
});
nextBtn.addEventListener('click', ()=>{
  if (currentPage < totalPages) {
    currentPage++;
    renderGrid();
  }
});

function init(){
  renderGrid();
  updatePanels(selectedIndex);
  highlightSelected();
}
init();
