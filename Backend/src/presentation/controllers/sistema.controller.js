export class SistemaController {
  // casos: { obtenerEstadoApi }
  constructor(casos) {
    this.casos = casos;
  }

  estado = (req, res) => {
    res.json(this.casos.obtenerEstadoApi.execute());
  };
}   