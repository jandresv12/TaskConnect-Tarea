// Devuelve el estado de la API: si está en línea, su versión y desde cuándo está encendida.
// No consulta la base de datos, así sirve para monitoreo (Render, pruebas de humo) sin costo.
export class ObtenerEstadoApi {
  // version: texto de la versión (viene de package.json)
  // reloj: función que devuelve la fecha actual (se puede reemplazar en las pruebas)
  constructor({ version, reloj = () => new Date() }) {
    this.version = version;
    this.reloj = reloj;
    this.inicio = this.reloj();
  }

  execute() {
    const ahora = this.reloj();
    return {
      estado: 'ok',
      servicio: 'taskconnect-api',
      version: this.version,
      fecha: ahora.toISOString(),
      segundos_activo: Math.floor((ahora - this.inicio) / 1000)
    };
  }
}