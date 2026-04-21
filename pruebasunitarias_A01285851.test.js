
function clasificarTriangulo(a, b, c) {
    if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c)) {
      throw new Error('Longitud no válida');
    }
    if (a <= 0 || b <= 0 || c <= 0) {
      throw new Error('Longitud no válida');
    }
    if (a + b <= c || a + c <= b || b + c <= a) {
      throw new Error('No es un triángulo');
    }
    if (a === b && b === c) return 'Equilátero';
    if (a === b || b === c || a === c) return 'Isósceles';
    return 'Escaleno';
  }
  

  
  describe('Equilátero', () => {
    test('Triángulo equilátero', () => {
      // Arrange
      const a = 3, b = 3, c = 3;
      const expected = 'Equilátero';
      // Act
      const result = clasificarTriangulo(a, b, c);
      // Assert
      expect(result).toBe(expected);
    });
  });
  
  describe('Isósceles', () => {
    test('Isósceles a = b', () => {
      // Arrange
      const a = 5, b = 5, c = 3;
      const expected = 'Isósceles';
      // Act
      const result = clasificarTriangulo(a, b, c);
      // Assert
      expect(result).toBe(expected);
    });
  
    test('Isósceles b = c', () => {
      // Arrange
      const a = 3, b = 5, c = 5;
      const expected = 'Isósceles';
      // Act
      const result = clasificarTriangulo(a, b, c);
      // Assert
      expect(result).toBe(expected);
    });
  
    test('Isósceles a = c', () => {
      // Arrange
      const a = 5, b = 3, c = 5;
      const expected = 'Isósceles';
      // Act
      const result = clasificarTriangulo(a, b, c);
      // Assert
      expect(result).toBe(expected);
    });

  });
  
  describe('Escaleno', () => {
    test('Escaleno', () => {
      // Arrange
      const a = 3, b = 4, c = 5;
      const expected = 'Escaleno';
      // Act
      const result = clasificarTriangulo(a, b, c);
      // Assert
      expect(result).toBe(expected);
    });
  
    test('Escaleno', () => {
      // Arrange
      const a = 5, b = 7, c = 9;
      const expected = 'Escaleno';
      // Act
      const result = clasificarTriangulo(a, b, c);
      // Assert
      expect(result).toBe(expected);
    });

  });
  
  
  describe('Inválidas: lados en cero', () => {
    test('Un lado igual a 0', () => {
      // Arrange
      const a = 0, b = 3, c = 3;
      // Act & Assert
      expect(() => clasificarTriangulo(a, b, c)).toThrow();
    });
  
    test('Dos lados iguales a 0', () => {
      // Arrange
      const a = 0, b = 0, c = 3;
      // Act & Assert
      expect(() => clasificarTriangulo(a, b, c)).toThrow();
    });
  
    test('Todos los lados iguales a 0', () => {
      // Arrange
      const a = 0, b = 0, c = 0;
      // Act & Assert
      expect(() => clasificarTriangulo(a, b, c)).toThrow();
    });
  });
  
  describe('Inválidas: lados negativos', () => {
    test('Un lado negativo', () => {
      // Arrange
      const a = -1, b = 3, c = 3;
      // Act & Assert
      expect(() => clasificarTriangulo(a, b, c)).toThrow();
    });
  
    test('Todos los lados negativos', () => {
      // Arrange
      const a = -1, b = -2, c = -3;
      // Act & Assert
      expect(() => clasificarTriangulo(a, b, c)).toThrow();
    });
  });
  
  describe('Inválidas: tipo de dato', () => {
    test('Un lado es número flotante', () => {
      // Arrange
      const a = 1.5, b = 2, c = 3;
      // Act & Assert
      expect(() => clasificarTriangulo(a, b, c)).toThrow();
    });
  });
  
  describe('Inválidas: triángulo imposible', () => {
    test('Imposible: a >= b + c', () => {
      // Arrange
      const a = 10, b = 3, c = 5;
      // Act & Assert
      expect(() => clasificarTriangulo(a, b, c)).toThrow('No es un triángulo');
    });
  
    test('Imposible: b >= a + c', () => {
      // Arrange
      const a = 3, b = 10, c = 5;
      // Act & Assert
      expect(() => clasificarTriangulo(a, b, c)).toThrow('No es un triángulo');
    });
  
    test('Imposible: c >= a + b', () => {
      // Arrange
      const a = 3, b = 5, c = 10;
      // Act & Assert
      expect(() => clasificarTriangulo(a, b, c)).toThrow('No es un triángulo');
    });
  });
  