class hero {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    if (["mago", "guerreiro", "monge", "ninja"].includes(tipo)) {
      this.tipo = tipo;
    } else {
      this.tipo = "guerreiro";
    }
  }

  atacar() {
    let ataque = "";

    if (this.tipo === "mago") {
      ataque = "magia";
    } else if (this.tipo === "guerreiro") {
      ataque = "espada";
    } else if (this.tipo === "monge") {
      ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
      ataque = "shuriken";
    }
    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

let zordia = new hero("Zordia", 20, "mago");
zordia.atacar();
let sirius = new hero("Sirius", 50, "guerreiro");
sirius.atacar();
let baltazar = new hero("Baltazar", 40, "monge");
baltazar.atacar();
let valquiria = new hero("Valquiria", 34, "ninja");
valquiria.atacar();
let dumbledoor = new hero("DumbleDoor", 25, "feiticeiro");
dumbledoor.atacar();
