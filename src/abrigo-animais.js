class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex:   { tipo: 'cão',  brinquedos: ['RATO', 'BOLA'] },
      Mimi:  { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo:  { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero:  { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola:  { tipo: 'cão',  brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe:  { tipo: 'cão',  brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco:  { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
    this.brinquedosValidos = ['RATO','BOLA','LASER','CAIXA','NOVELO','SKATE'];
  }

  validaEntradas(p1, p2, animaisFormatados) {
    const vistos = new Set();
    for (let animal of animaisFormatados) {
      if (!this.animais[animal] || vistos.has(animal)) throw new Error('Animal inválido');
      vistos.add(animal);
    }

    for (let lista of [p1, p2]) {
      const vistosB = new Set();
      for (let b of lista) {
        if (!this.brinquedosValidos.includes(b) || vistosB.has(b)) {
          throw new Error('Brinquedo inválido');
        }
        vistosB.add(b);
      }
    }
  }

  verificaBrinquedos(animal, brinquedosPessoa, jaAdotados) {
    if (animal.tipo === 'jabuti') {
      return jaAdotados.length > 0;
    }

    let favoritos = animal.brinquedos;
    let idx = 0;

    for (let b of brinquedosPessoa) {
      if (b === favoritos[idx]) idx++;
      if (idx === favoritos.length) return true;
    }

    return false;
  }



  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const pessoa1 = brinquedosPessoa1.split(',').map(b => b.trim());
      const pessoa2 = brinquedosPessoa2.split(',').map(b => b.trim());
      const animaisFormatados   = ordemAnimais.split(',').map(a => a.trim());

  
      
      this.validaEntradas(pessoa1, pessoa2, animaisFormatados);

      
      let adotados = { 1: [], 2: [] };
      let resultado = [];

      for (let nome of animaisFormatados) {
        const animal = this.animais[nome];
        if (!animal) return { erro: 'Animal inválido' };

        let brinquedo1 = this.verificaBrinquedos(animal, pessoa1, adotados[1]);
        let brinquedo2 = this.verificaBrinquedos(animal, pessoa2, adotados[2]);

        let destino = 'abrigo';
        if (brinquedo1 && !brinquedo2 && adotados[1].length < 3) {
          destino = 'pessoa 1';
          adotados[1].push(nome);
        } else if (brinquedo2 && !brinquedo1 && adotados[2].length < 3) {
          destino = 'pessoa 2';
          adotados[2].push(nome);
        } else if (brinquedo1 && brinquedo2) {
          destino = 'abrigo';
        }

        resultado.push(`${nome} - ${destino}`);
      }

      return { lista: resultado.sort() };

    } catch (e) {
      return { erro: e.message };
    }
  }

  
}
export { AbrigoAnimais as AbrigoAnimais };
