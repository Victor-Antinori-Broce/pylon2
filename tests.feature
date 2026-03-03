Feature: CLI inti sync - Introspección y Generación de Código SDK
  Como desarrollador usando Inti.js
  Quiero ejecutar un comando para sincronizar mi esquema del CMS localmente
  Para tener autocompletado total (IntelliSense) y funciones fuertemente tipadas en mis archivos .astro.

  Scenario: El adaptador expone el contrato de introspección
    Given que el desarrollador utiliza "GremiusAdapter"
    When el sistema invoca el método "introspect()"
    Then el adaptador debe conectarse a la fuente de datos
    And debe retornar un objeto estandarizado que describa las colecciones y sus campos (ej. Tournament: { name: string, date: Date })
    And no debe fallar si una colección está vacía.

  Scenario: Generación del archivo de definiciones de TypeScript
    Given que el CLI recibe un esquema válido del adaptador
    When el generador procesa el esquema
    Then debe escribir un archivo "inti.d.ts" en la raíz o directorio configurado del proyecto
    And el archivo debe contener interfaces de TypeScript válidas y exportadas para cada colección (ej. "export interface Tournament { ... }").

  Scenario: Generación del SDK envuelto y listo para usar
    Given que el CLI ha generado los tipos en "inti.d.ts"
    When el generador crea el archivo "inti-sdk.ts"
    Then el archivo debe importar las interfaces de "inti.d.ts"
    And debe exportar funciones de acceso a datos fuertemente tipadas (ej. "export const getTournaments = (): Promise<Tournament[]> => ...")
    And el desarrollador debe poder importar "getTournaments" en su frontend de Astro con autocompletado completo.
