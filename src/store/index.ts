import { configureStore } from "@reduxjs/toolkit";
import categoriasSlice from "./reducers/categorias";
import itensSlice from "./reducers/itens"
import carrinhoSlice from "./reducers/carrinho"
import buscaSlice from "./reducers/busca"
import categoriaListener from "./middlewares/categorias";
import itensListener from "./middlewares/itens";
import createSagaMiddleware from "redux-saga";
import { categoriasSaga } from "./sagas/categorias";
import { carrinhoSaga } from "./sagas/carrinho";
import usuarioSlice from "./reducers/usuario"


// Criando o middleware saga
const sagaMiddleware = createSagaMiddleware();

// configuramos os stores com os todos os slices
const store = configureStore({
    reducer: {
        categorias: categoriasSlice,
        itens: itensSlice,
        carrinho: carrinhoSlice,
        busca: buscaSlice,
        usuario: usuarioSlice
    },
    // Inserindo os middlewares default e um listener
    middleware: getDefaultMiddleware => 
        getDefaultMiddleware()
            .prepend(
                categoriaListener.middleware, 
                itensListener.middleware,
                sagaMiddleware
            )
})

// inserindo sagas dos componentes

sagaMiddleware.run(categoriasSaga);
sagaMiddleware.run(carrinhoSaga);

// retornamos o tipo de store como RootState
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;