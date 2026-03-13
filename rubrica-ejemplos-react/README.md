# App de Ejemplos de Estado en React

Proyecto simple para cubrir la tarea:

1. Que es `state` en React y como funciona.
2. Que es un manejador de estados y como funciona.
3. Que es Redux y ejemplo de uso.
4. Que es Zustand y ejemplo de uso.

## Investigacion Resumida

### a) State en React
`state` es informacion interna de un componente. Cuando se actualiza con `setState` (o `setX` de `useState`), React vuelve a renderizar ese componente con los nuevos datos.

Ejemplo en la app: tarjeta **a) State en React**, con nombre y likes.

### b) Manejador de estados
Un manejador de estados organiza y centraliza cambios de datos para evitar pasar props por muchos niveles (prop drilling). Puede ser local (Context + useReducer) o librerias externas.

Ejemplo en la app: tarjeta **b) Manejador de estados**, usando **Context + useReducer** para alternar modo claro/oscuro.

### c) Redux
Redux es una libreria para estado global predecible. Se basa en:
- `store`: fuente unica de verdad.
- `actions`: describen que cambio ocurre.
- `reducers`: calculan el nuevo estado segun la accion.

Ejemplo en la app: tarjeta **c) Redux**, contador global con `increment`, `decrement`, `reset`.

### d) Zustand
Zustand es una libreria minima para estado global. Crea una tienda con funciones y estado sin mucha configuracion, y cada componente se suscribe solo a lo que necesita.

Ejemplo en la app: tarjeta **d) Zustand**, lista de tareas con agregar, marcar y limpiar completadas.

## Como Ejecutar

```bash
npm install
npm run dev
```

Abrir la URL que muestra Vite (normalmente `http://localhost:5173/`).
