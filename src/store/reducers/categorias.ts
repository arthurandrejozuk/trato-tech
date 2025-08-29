import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { ICategoria } from "../../Interfaces";
import categoriasService from "../../services/categoria";

// import { resetarCarrinho } from "./carrinho";

// Categorias fixas
const estadoInicial: ICategoria[] = []


// Criando uma action para categoria 
export const carregarCategorias = createAction('categorias/carregar');

export const carregarUmaCategoria = createAction<string>('categorias/carregarUma');

export const buscarCategorias: any = createAsyncThunk(
    "categorias/buscar",
    categoriasService.buscar
)

const categoriasSlice = createSlice({
    name: "categorias",
    initialState: estadoInicial,
    reducers: {
        adicionarTodasAsCategorias: (state, {payload}) => {
            return payload;
        }, 
        adicionarUmaCategoria: (state, {payload}) => {
            state.push(payload);
        }
    },
    extraReducers: builder => {
        builder
        .addCase(
            buscarCategorias.fulfilled,
            (state, {payload}) => {
                return payload
            }
        )
    }
});

export const {  adicionarTodasAsCategorias, adicionarUmaCategoria } = categoriasSlice.actions;

export default categoriasSlice.reducer;