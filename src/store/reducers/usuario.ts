import { createSlice } from "@reduxjs/toolkit";
import type { IUsuario } from "../../Interfaces";

const initialState: IUsuario = {id:0, nome: "", cartoes: []}

const usuarioSlice = createSlice({
    name: "usuario",
    initialState,
    reducers: {
        adicionarUsuario: (state, {payload}) => {
            return payload;
        }
    }
})

export const {adicionarUsuario} = usuarioSlice.actions

export default usuarioSlice.reducer;