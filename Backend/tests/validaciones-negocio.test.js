// Pruebas unitarias de las validaciones de negocio (textos, montos, dominios de correo y perfil por rol).
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import {
  validarTexto,
  validarMonto,
  revisarDominioCorreo,
  validarPerfilPorRol
} from '../src/application/validations/validaciones.js';
import { ErrorValidacion } from '../src/application/errors/errores.js';

describe('validarTexto', () => {
  test('acepta un texto dentro de los límites', () => {
    assert.equal(validarTexto('Diseño de logotipo', 'El título', 5, 100), null);
  });

  test('rechaza el texto vacío o con solo espacios', () => {
    assert.equal(validarTexto('   ', 'El título', 5, 100), 'El título es obligatorio');
  });

  test('controla el mínimo y el máximo de caracteres', () => {
    assert.equal(validarTexto('Web', 'El título', 5, 100), 'El título debe tener al menos 5 caracteres');
    assert.equal(validarTexto('x'.repeat(101), 'El título', 5, 100), 'El título no puede superar los 100 caracteres');
  });
});

describe('validarMonto', () => {
  test('acepta montos positivos con hasta 2 decimales', () => {
    assert.equal(validarMonto(150, 'El presupuesto', 5000), null);
    assert.equal(validarMonto('99.99', 'El presupuesto', 5000), null);
  });

  test('rechaza cero, negativos y valores que no son números', () => {
    assert.equal(validarMonto(0, 'El presupuesto', 5000), 'El presupuesto debe ser mayor a 0');
    assert.equal(validarMonto(-10, 'El presupuesto', 5000), 'El presupuesto debe ser mayor a 0');
    assert.equal(validarMonto('abc', 'El presupuesto', 5000), 'El presupuesto debe ser mayor a 0');
  });

  test('rechaza montos sobre el tope', () => {
    assert.equal(validarMonto(6000, 'El presupuesto', 5000), 'El presupuesto no puede superar $5000');
  });

  test('rechaza más de 2 decimales', () => {
    assert.equal(validarMonto('10.555', 'El presupuesto', 5000), 'El presupuesto admite máximo 2 decimales');
  });
});

describe('revisarDominioCorreo', () => {
  test('acepta dominios reales', () => {
    assert.equal(revisarDominioCorreo('ana@gmail.com'), null);
    assert.equal(revisarDominioCorreo('ana@utmachala.edu.ec'), null);
  });

  test('sugiere el dominio correcto ante un error de tipeo', () => {
    assert.equal(revisarDominioCorreo('ana@gmial.com'), 'Revisa el dominio, ¿quisiste decir gmail.com?');
  });

  test('rechaza dominios de prueba y correos desechables', () => {
    assert.match(revisarDominioCorreo('ana@example.com'), /dominios de prueba/);
    assert.equal(revisarDominioCorreo('ana@mailinator.com'), 'No se aceptan correos temporales o desechables');
  });
});

describe('validarPerfilPorRol', () => {
  const perfilFreelancer = {
    id_profesion: 1,
    descripcion: 'Desarrollador web con experiencia en Angular y Node.js',
    experiencia: 3
  };

  test('acepta un perfil de freelancer completo', () => {
    assert.doesNotThrow(() => validarPerfilPorRol('freelancer', perfilFreelancer));
  });

  test('exige la profesión al freelancer con un error 400', () => {
    assert.throws(
      () => validarPerfilPorRol('freelancer', { ...perfilFreelancer, id_profesion: null }),
      (error) => error instanceof ErrorValidacion && error.status === 400 && error.message === 'La profesión es obligatoria'
    );
  });

  test('limita los años de experiencia entre 0 y 60', () => {
    assert.throws(() => validarPerfilPorRol('freelancer', { ...perfilFreelancer, experiencia: 70 }), ErrorValidacion);
  });

  test('limita el nombre de la empresa del cliente a 30 caracteres', () => {
    assert.doesNotThrow(() => validarPerfilPorRol('cliente', { empresa: 'Mi Empresa' }));
    assert.throws(() => validarPerfilPorRol('cliente', { empresa: 'x'.repeat(31) }), ErrorValidacion);
  });
});