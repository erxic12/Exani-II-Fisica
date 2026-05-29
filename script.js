const preguntas = [

{
pregunta:"¿Cuál es la fuerza centrípeta de un objeto de 2 kg que gira a 4 m/s en un radio de 2 m?",
opciones:["8 N","16 N","32 N","4 N"],
correcta:1,
explicacion:"Fc = mv²/r = 2(16)/2 = 16 N"
},

{
pregunta:"Unidad de frecuencia:",
opciones:["Joule","Tesla","Hertz","Newton"],
correcta:2,
explicacion:"La frecuencia se mide en Hertz (Hz)."
},

{
pregunta:"¿Qué magnitud representa p = mv?",
opciones:["Trabajo","Cantidad de movimiento","Potencia","Energía"],
correcta:1,
explicacion:"Es la cantidad de movimiento."
},

{
pregunta:"Ley de reflexión:",
opciones:[
"Ángulo incidente mayor",
"Ángulo reflejado mayor",
"Son iguales",
"Son opuestos"
],
correcta:2,
explicacion:"Ángulo de incidencia = ángulo de reflexión."
},

{
pregunta:"Velocidad de una onda si f=10 Hz y λ=3 m",
opciones:["30","13","7","3"],
correcta:0,
explicacion:"v=fλ=10×3=30"
},

{
pregunta:"¿Qué lente converge la luz?",
opciones:["Convexa","Cóncava","Plana","Esférica"],
correcta:0,
explicacion:"La lente convexa concentra los rayos."
},

{
pregunta:"Unidad de fuerza:",
opciones:["J","N","Hz","W"],
correcta:1,
explicacion:"La fuerza se mide en Newton."
},

{
pregunta:"¿Qué estudia la óptica?",
opciones:[
"Movimiento",
"Luz",
"Electricidad",
"Calor"
],
correcta:1,
explicacion:"La óptica estudia la luz."
},

{
pregunta:"¿Qué es un campo magnético?",
opciones:[
"Zona donde actúan fuerzas magnéticas",
"Corriente eléctrica",
"Tipo de energía",
"Ninguna"
],
correcta:0,
explicacion:"Describe la influencia magnética."
},

{
pregunta:"Trabajo realizado por 20 N en 4 m",
opciones:["80 J","40 J","20 J","5 J"],
correcta:0,
explicacion:"W=Fd=20×4=80J"
},

{
pregunta:"Periodo y frecuencia son:",
opciones:[
"Inversamente proporcionales",
"Iguales",
"Directos",
"Ninguno"
],
correcta:0,
explicacion:"T=1/f"
},

{
pregunta:"Unidad de energía:",
opciones:["N","J","Hz","m"],
correcta:1,
explicacion:"Joule."
},

{
pregunta:"¿Qué fenómeno ocurre al cambiar de medio?",
opciones:[
"Reflexión",
"Refracción",
"Interferencia",
"Resonancia"
],
correcta:1,
explicacion:"Refracción."
},

{
pregunta:"Movimiento repetitivo alrededor del equilibrio:",
opciones:[
"MRU",
"MAS",
"MRUA",
"MCU"
],
correcta:1,
explicacion:"Movimiento Armónico Simple."
},

{
pregunta:"¿Qué produce una corriente eléctrica?",
opciones:[
"Campo magnético",
"Luz",
"Gravedad",
"Nada"
],
correcta:0,
explicacion:"Produce un campo magnético."
},

{
pregunta:"Unidad de campo magnético:",
opciones:[
"Tesla",
"Joule",
"Volt",
"Newton"
],
correcta:0,
explicacion:"Tesla."
},

{
pregunta:"Fórmula de velocidad de onda:",
opciones:[
"v=fλ",
"v=m/t",
"v=d/t²",
"v=f+t"
],
correcta:0,
explicacion:"v=fλ"
},

{
pregunta:"¿Qué conserva un choque aislado?",
opciones:[
"Temperatura",
"Cantidad de movimiento",
"Color",
"Volumen"
],
correcta:1,
explicacion:"Se conserva el momento lineal."
},

{
pregunta:"Rapidez angular se mide en:",
opciones:[
"rad/s",
"m/s",
"N",
"Hz"
],
correcta:0,
explicacion:"radianes por segundo."
},

{
pregunta:"La frecuencia aumenta cuando:",
opciones:[
"Disminuye el periodo",
"Aumenta el periodo",
"No cambia",
"Se detiene"
],
correcta:0,
explicacion:"Son inversas."
},

{
pregunta:"Unidad del trabajo:",
opciones:[
"Joule",
"Tesla",
"Hertz",
"Newton"
],
correcta:0,
explicacion:"Joule."
},

{
pregunta:"¿Qué onda no necesita medio material?",
opciones:[
"Mecánica",
"Electromagnética",
"Sonora",
"Sísmica"
],
correcta:1,
explicacion:"Electromagnética."
},

{
pregunta:"La energía cinética depende de:",
opciones:[
"Velocidad",
"Color",
"Forma",
"Volumen"
],
correcta:0,
explicacion:"Depende de la velocidad."
},

{
pregunta:"¿Qué estudia el electromagnetismo?",
opciones:[
"Luz",
"Fuerzas eléctricas y magnéticas",
"Sonido",
"Calor"
],
correcta:1,
explicacion:"Relaciona electricidad y magnetismo."
}

];

let actual = 0;
let respuestas = [];
let tiempo = 2700;

function iniciarExamen(){
document.getElementById("inicio").classList.add("hidden");
document.getElementById("examen").classList.remove("hidden");
mostrarPregunta();
iniciarTimer();
}

function mostrarPregunta(){

let p = preguntas[actual];

document.getElementById("contador").innerText =
`Pregunta ${actual+1} de ${preguntas.length}`;

document.getElementById("pregunta").innerText =
p.pregunta;

let html="";

p.opciones.forEach((op,index)=>{
html+=`
<div class="option"
onclick="seleccionar(${index},this)">
${op}
</div>
`;
});

document.getElementById("opciones").innerHTML=html;

document.getElementById("barra").style.width=
((actual)/preguntas.length)*100+"%";
}

function seleccionar(indice,elemento){

document.querySelectorAll(".option")
.forEach(op=>op.classList.remove("selected"));

elemento.classList.add("selected");

respuestas[actual]=indice;
}

function siguientePregunta(){

if(respuestas[actual]==null){
alert("Selecciona una respuesta");
return;
}

actual++;

if(actual<preguntas.length){
mostrarPregunta();
}else{
mostrarResultado();
}
}

function mostrarResultado(){

document.getElementById("examen")
.classList.add("hidden");

document.getElementById("resultado")
.classList.remove("hidden");

let aciertos=0;
let detalle="";

preguntas.forEach((p,i)=>{

if(respuestas[i]===p.correcta){
aciertos++;
}

detalle+=`
<hr><br>
<b>${i+1}. ${p.pregunta}</b><br>
Respuesta correcta:
${p.opciones[p.correcta]}<br>
${p.explicacion}<br><br>
`;
});

document.getElementById("puntaje").innerHTML=
`${aciertos} / ${preguntas.length}
 (${Math.round(aciertos/preguntas.length*100)}%)`;

document.getElementById("detalle").innerHTML=
detalle;
}

function iniciarTimer(){

setInterval(()=>{

tiempo--;

let min=Math.floor(tiempo/60);
let seg=tiempo%60;

document.getElementById("timer").innerText=
`${String(min).padStart(2,"0")}:${String(seg).padStart(2,"0")}`;

if(tiempo<=0){
mostrarResultado();
}

},1000);

}