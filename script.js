//Ejercicio 1
async function getPeliculas() {
  const peliculas = await fetch("https://swapi.info/api/films").then((res) =>
    res.json(),
  );
  return peliculas.map((peli) => ({
    nombre: peli.title,
    anio: peli.release_date,
  }));
}
// getPeliculas().then((resultado) => console.log(resultado));

function paintGraphPeliculas(resultado) {
  const listNombres = [];
  const listAnios = [];
  resultado.forEach((pelicula) => {
    listNombres.push(pelicula.nombre);
    const anioNumero = parseInt(pelicula.anio.slice(0, 4));
    listAnios.push(anioNumero);
  });
  return { listNombres, listAnios };
}

getPeliculas().then((resultado) => {
  const resultadoArrays = paintGraphPeliculas(resultado);
  const listNombres = resultadoArrays.listNombres;
  const listAnios = resultadoArrays.listAnios;

  new Chartist.Line(
    ".ct-chart",
    {
      labels: listNombres,
      series: [listAnios],
    },
    {
      fullWidth: true,
      chartPadding: { right: 40 },
    },
  );
});

//Ejercicio 2
async function getPersonajes() {
  const personajes = await fetch("https://swapi.info/api/people").then((res) =>
    res.json(),
  );
  return personajes.map((personaje) => ({
    nombre: personaje.name,
    numPeliculas: personaje.films.length,
  }));
}
// getPersonajes().then((resultado)=> console.log(resultado));

function paintGraphPersonajes(resultado) {
  const listNombres = [];
  const listNumPeliculas = [];
  resultado.forEach((personaje) => {
    listNombres.push(personaje.nombre);
    listNumPeliculas.push(personaje.numPeliculas);
  });
  return { listNombres, listNumPeliculas };
}

getPersonajes().then((resultado) => {
  const resultadoArrays = paintGraphPersonajes(resultado);
  const listNombres = resultadoArrays.listNombres;
  const listNumPeliculas = resultadoArrays.listNumPeliculas;

  var data = {
    labels: listNombres,
    series: [listNumPeliculas],
  };

  var options = {
    high: Math.max(...listNumPeliculas) + 1,
    low: 0,
    axisX: {
      labelInterpolationFnc: function (value, index) {
        return index % 3 === 0 ? value : null; //Solo muestra cada tercer nombre, para no superponerse en el eje X
      },
      showGrid: false,
    },
  };

  new Chartist.Bar(".ct-chart2", data, options);
});
