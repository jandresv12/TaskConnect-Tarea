// Pruebas unitarias de las validaciones de datos de usuario (nombre, correo, teléfono y contraseña).
// Se ejecutan con el runner nativo de Node.js: npm test
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import {
  validarNombreCompleto,
  validarCorreo,
  validarTelefono,
  normalizarTelefono,
  validarContrasena
} from '../src/application/validations/validaciones.js';

describe('validarNombreCompleto', () => {
  test('acepta 2 nombres y 2 apellidos', () => {
    assert.equal(validarNombreCompleto('Juan Carlos Pérez López'), null);
  });

  test('normaliza espacios repetidos antes de validar', () => {
    assert.equal(validarNombreCompleto('  Ana   María  Ruiz   Mora '), null);
  });

  test('rechaza el nombre vacío', () => {
    assert.equal(validarNombreCompleto(''), 'El nombre es obligatorio');
  });

  test('rechaza si no tiene exactamente 4 palabras', () => {
    assert.equal(validarNombreCompleto('Juan Pérez'), 'El nombre debe tener exactamente 2 nombres y 2 apellidos');
  });

  test('rechaza números dentro del nombre', () => {
    assert.match(validarNombreCompleto('Juan C4rlos Pérez López'), /solo puede contener letras/);
  });
});

describe('validarCorreo', () => {
  test('acepta un correo válido', () => {
    assert.equal(validarCorreo('ana.lopez@gmail.com'), null);
  });

  test('rechaza el correo vacío', () => {
    assert.equal(validarCorreo(''), 'El correo es obligatorio');
  });

  test('rechaza puntos consecutivos', () => {
    assert.equal(validarCorreo('ana..lopez@gmail.com'), 'El formato del correo no es válido');
  });

  test('rechaza un correo sin dominio', () => {
    assert.equal(validarCorreo('ana.lopez@'), 'El formato del correo no es válido');
  });
});

describe('validarTelefono y normalizarTelefono', () => {
  test('el teléfono es opcional', () => {
    assert.equal(validarTelefono(''), null);
    assert.equal(validarTelefono(undefined), null);
  });

  test('acepta celular nacional e internacional de Ecuador', () => {
    assert.equal(validarTelefono('0991234567'), null);
    assert.equal(validarTelefono('+593991234567'), null);
    assert.equal(validarTelefono('099 123-4567'), null);
  });

  test('rechaza un número incompleto', () => {
    assert.equal(validarTelefono('12345'), 'El teléfono no es válido (ej. 0991234567)');
  });

  test('normaliza quitando espacios y guiones', () => {
    assert.equal(normalizarTelefono('099 123-4567'), '0991234567');
    assert.equal(normalizarTelefono(''), null);
  });
});

describe('validarContrasena', () => {
  test('acepta una contraseña segura', () => {
    assert.deepEqual(validarContrasena('Mx#7kq!Lw2'), []);
  });

  test('informa todas las reglas que no cumple una contraseña débil', () => {
    const fallas = validarContrasena('abc');
    assert.ok(fallas.includes('debe tener entre 8 y 64 caracteres'));
    assert.ok(fallas.includes('debe tener una letra mayúscula'));
    assert.ok(fallas.includes('debe tener un número'));
    assert.ok(fallas.includes('debe tener un carácter especial'));
  });

  test('rechaza secuencias y caracteres repetidos', () => {
    assert.ok(validarContrasena('Xy#1234zW').includes('no puede tener secuencias (123, abc) ni caracteres repetidos (aaa)'));
    assert.ok(validarContrasena('Xy#7aaaW2').includes('no puede tener secuencias (123, abc) ni caracteres repetidos (aaa)'));
  });

  test('rechaza palabras comunes', () => {
    assert.ok(validarContrasena('Mi#Password7').includes('no puede contener palabras comunes'));
  });

  test('rechaza contraseñas con el nombre o el correo del usuario', () => {
    const fallas = validarContrasena('Ernesto#2026Mx', {
      correo: 'ejmaldonado@gmail.com',
      nombre: 'Ernesto Jahir Maldonado Gomez'
    });
    assert.ok(fallas.includes('no puede contener tu nombre ni tu correo'));
  });
});