# C2 · Slice de Redux Toolkit (pagosSlice)

## Objetivo
Crear un slice de Redux Toolkit con un thunk asíncrono `fetchPagos(clienteId)` que consulte `GET /pagos?cliente_id=`, manejando los estados de carga, éxito y error.

## Puntos resueltos

1. **Thunk asíncrono con createAsyncThunk**
   `fetchPagos` recibe `clienteId`, hace el `GET` con axios y retorna los datos. `createAsyncThunk` genera automáticamente los 3 action types: `pending`, `fulfilled`, `rejected`.

2. **Estados de carga en el state**
   El slice mantiene `status: 'idle' | 'loading' | 'succeeded' | 'failed'`, para que la UI sepa exactamente en qué punto va la petición.

3. **Manejo de error**
   El thunk envuelve la llamada en `try/catch` y usa `rejectWithValue` para pasar un mensaje de error controlado al reducer `.rejected`, en vez de dejar pasar el error crudo de axios.

4. **extraReducers**
   Cada uno de los 3 casos (`pending`, `fulfilled`, `rejected`) actualiza `status` y, según corresponda, `items` o `error`, sin necesidad de reducers manuales adicionales.

## Resultado
`pagosSlice.js` expone el thunk `fetchPagos` y un reducer que refleja el ciclo completo de una petición asíncrona (carga → éxito/error), listo para conectarse a un componente con `useSelector`/`useDispatch`.