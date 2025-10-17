/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Se sei in difficoltà puoi chiedere aiuto a un Teaching Assistant
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per farlo puoi utilizzare il terminale Bash, quello di VSCode o quello del tuo sistema operativo (se utilizzi macOS o Linux)
*/


 /*
 ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.
*/

/* 
1  NUMBER --> serve per i numeri, qualsiasi tipo di numero, sia intero che con la virgola, e anche negativo(5, 2.5, -1)
*/
console.log(typeof 24);
/*
2  STRING --> utilizzato per parole o frasi, racchiuse tra le virgolette("ciao")
*/
console.log(typeof "emanuele");
/*
3  BOOLEAN --> serve per dire se una cosa è vera o falsa(true or false)
*/
console.log(typeof true);
console.log(typeof false);
/*
4  UNDEFINED --> è una variabile che esiste, a cui non è stato assegnato ancora il valore(let emanuele = )
*/
/*
5  NULL --> è una variabile senza valore come undefined, ma è stata svuotata di proposito(let emanule = null)
6  OBJECT --> serve per raggruppare più informazioni insieme,come se fosse una scatola con etichette
7  ARRAY --> è come object ma serve per creare liste di cose senza la necessità di inserire la chiave
 */

let emanuele = [
    "sargeni",
    25,
    "epicode",

];
console.log(emanuele);
console.log(typeof emanuele);



/* ESERCIZIO 2
 Descrivi cos'è un oggetto in JavaScript, con parole tue.
*/

/* OBJECT è come una scatola che contiene informazioni, ma a differenza di array
ogni informazione ha un nome(chiave) e un valore.
 */
let persona = {
    nome: "emanuele",
    cognome: "sargeni",
    età: 25,
    corso: "web development"
    
};
console.log( typeof persona);
console.log(persona);


/* ESERCIZIO 3
 Scrivi il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/

 let num1 = 12;
 let num2 = 20
 let somma = num1 + num2;
 console.log(somma); 

/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/

 let X = 12;
 console.log(X);

/* ESERCIZIO 5
 Crea una variable chiamata "name" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

let Name = "emanuele"
console.log(Name);

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

let num = 4;
let sottrazione = X - 4;
console.log(sottrazione);


/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 Infine, verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
 NON HAI BISOGNO DI UN BLOCCO IF/ELSE. E' sufficiente utilizzare console.log().
*/

let name1 = "jonh";
let name2 = "Jonh";
console.log(name1 !== name2);
console.log(name1 === name2);
console.log(name1.toLowerCase() === name2.toLowerCase());

