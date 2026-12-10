// Pruebas unitarias de la especificación de filtros de proyectos (capa de dominio).
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import { ProyectoSpecification } from '../src/domain/specifications/proyecto-specification.js';

describe('ProyectoSpecification', () => {
  test('sin filtros no tiene criterios de búsqueda', () => {
    assert.equal(new ProyectoSpecification().hasFilters(), false);
    assert.equal(new ProyectoSpecification({}).hasFilters(), false);
  });

  test('los valores vacíos o nulos no cuentan como filtro', () => {
    const spec = new ProyectoSpecification({ id_categoria: '', presupuesto_min: null, presupuesto_max: undefined });
    assert.equal(spec.hasFilters(), false);
  });

  test('detecta el filtro por categoría', () => {
    assert.equal(new ProyectoSpecification({ id_categoria: 3 }).hasFilters(), true);
  });

  test('detecta los filtros de presupuesto, incluso el valor 0', () => {
    assert.equal(new ProyectoSpecification({ presupuesto_max: 500 }).hasFilters(), true);
    assert.equal(new ProyectoSpecification({ presupuesto_min: 0 }).hasFilters(), true);
  });

  test('guarda los valores recibidos', () => {
    const spec = new ProyectoSpecification({ id_categoria: 2, presupuesto_min: 100, presupuesto_max: 900 });
    assert.equal(spec.id_categoria, 2);
    assert.equal(spec.presupuesto_min, 100);
    assert.equal(spec.presupuesto_max, 900);
  });
});