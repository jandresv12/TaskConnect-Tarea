// Pruebas unitarias del caso de uso ObtenerEstadoApi (endpoint GET /api/health).
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import { ObtenerEstadoApi } from '../src/application/use-cases/queries/sistema/obtener-estado-api.js';

// Reloj falso: devuelve las fechas de la lista en orden
const crearReloj = (...fechas) => {
  let i = 0;
  return () => new Date(fechas[Math.min(i++, fechas.length - 1)]);
};

describe('ObtenerEstadoApi', () => {
  test('informa que la API está en línea con su versión', () => {
    const caso = new ObtenerEstadoApi({ version: '1.2.0' });
    const estado = caso.execute();
    assert.equal(estado.estado, 'ok');
    assert.equal(estado.servicio, 'taskconnect-api');
    assert.equal(estado.version, '1.2.0');
  });

  test('calcula los segundos que lleva encendida', () => {
    const reloj = crearReloj('2026-12-10T10:00:00Z', '2026-12-10T10:01:30Z');
    const estado = new ObtenerEstadoApi({ version: '1.2.0', reloj }).execute();
    assert.equal(estado.segundos_activo, 90);
    assert.equal(estado.fecha, '2026-12-10T10:01:30.000Z');
  });

  test('no expone datos sensibles', () => {
    const estado = new ObtenerEstadoApi({ version: '1.2.0' }).execute();
    assert.deepEqual(Object.keys(estado).sort(), ['estado', 'fecha', 'segundos_activo', 'servicio', 'version']);
  });
});