import { createListenerMiddleware } from "@reduxjs/toolkit";
import { adicionarTodasAsCategorias, adicionarUmaCategoria, carregarCategorias, carregarUmaCategoria } from "../reducers/categorias";
import categoriasService from "../../services/categoria";
import criarTarefa from "./utils/criarTarefa";
import type { ICategoria } from "../../Interfaces";


// Listeners permitem que o middleware seja chamado após uma mudança de estado
const categoriaListener = createListenerMiddleware();
 
// Começa a escutar uma ação
categoriaListener.startListening({
    //criamos a action 
    actionCreator: carregarCategorias,
    //Criamos a ação da action
    effect: async (action, { dispatch, fork, unsubscribe }) => {
        // Criamos uma função para criar uma tarefa para API
        const res = await criarTarefa({
            fork,
            dispatch,
            action: adicionarTodasAsCategorias,
            busca: categoriasService.buscar,
            textoCarregando: 'Carregando categorias',
            textoErro: 'Erro ao carregar categorias',
            textoSucesso: 'Categorias carregadas com sucesso'
        })
        if(res.status === "ok") {
            // Após a chamada, o listener de categoria deixa de ser chamado
            unsubscribe();
        }
    }
})

categoriaListener.startListening({
    actionCreator: carregarUmaCategoria,
    effect: async (action, { fork, dispatch, getState, unsubscribe }) => {
        const nomeCategoria = action.payload;
        const { categorias }: any = getState();
        const categoriaCarregada = categorias.some((categoria: ICategoria) => categoria.id === nomeCategoria);
        if(categoriaCarregada) return;
        if(categorias.length === 5) return unsubscribe()
        await criarTarefa({
            fork,
            dispatch,
            action: adicionarUmaCategoria,
            busca: () => categoriasService.buscarUma(nomeCategoria),
            textoCarregando: `Carregando categoria ${nomeCategoria}`,
            textoErro: `Erro ao carregar categoria de ${nomeCategoria}`,
            textoSucesso: `Categoria ${nomeCategoria} carregada com sucesso`
        })
    }
})

export default categoriaListener;