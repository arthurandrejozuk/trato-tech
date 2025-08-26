import { createListenerMiddleware } from "@reduxjs/toolkit";
import { adicionarItens } from "../reducers/itens";
import criarTarefa from "./utils/criarTarefa";
import itensService from "../../services/itens";
import { carregarUmaCategoria } from "../reducers/categorias";
import type { Item } from "../../Interfaces";

const itensListener = createListenerMiddleware();
//
itensListener.startListening({
    actionCreator: carregarUmaCategoria,
    effect: async (action, { dispatch, fork, unsubscribe, getState }) => {
        const { itens }: any = getState();

        if(itens.length === 25) return unsubscribe();

        const nomeCategoria = action.payload
        
        const itensCarregados = itens.some((item: Item) => item.categoria === nomeCategoria)

        if(itensCarregados) return;

        const res = await criarTarefa({
            fork,
            dispatch,
            action: adicionarItens, 
            busca: () => itensService.buscarDeCategorias(nomeCategoria),
            textoCarregando: 'Carregando itens',
            textoErro: 'Erro ao carregar itens',
            textoSucesso: 'Itens carregados com sucesso'
        })
        if(res.status === "ok"){    
            unsubscribe()
        }
    }
})
export default itensListener;