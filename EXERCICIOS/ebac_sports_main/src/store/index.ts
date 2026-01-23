import { configureStore } from '@reduxjs/toolkit'
import carrinhoReducer from '../slices/carrinhoSlice'
import { api } from '../services/api'

export const store = configureStore({
    reducer: {
        carrinho: carrinhoReducer,
        [api.reducerPath]: api.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware)
})
