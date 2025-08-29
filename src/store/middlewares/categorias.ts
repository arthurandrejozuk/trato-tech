import { createListenerMiddleware } from "@reduxjs/toolkit";
import { adicionarUmaCategoria, carregarUmaCategoria } from "../reducers/categorias";
import categoriasService from "../../services/categoria";
import criarTarefa from "./utils/criarTarefa";
import type { ICategoria } from "../../Interfaces";


// Listeners permitem que o middleware seja chamado após uma mudança de estado
const categoriaListener = createListenerMiddleware();
 
// criando um listener de categoria, que escuta carregarUmaCategoria
categoriaListener.startListening({
    actionCreator: carregarUmaCategoria,
    // criando a ação 
    effect: async (action, { fork, dispatch, getState, unsubscribe }) => {
        const id = action.payload; // recebe o id de categoria
        const { categorias }: any = getState(); // Pega o estado de categorias
        const categoriaCarregada = categorias.some((categoria: ICategoria) => categoria.id === id); // retorna true ou falso
        if(categoriaCarregada) return; // caso encontre apenas retorna
        if(categorias.length === 5) return unsubscribe() // no caso de não houver, apenas para desinscreve-se do listener
        await criarTarefa({
            fork, //Inicia uma mini tarefa
            dispatch, // para chamar uma action de redux
            action: adicionarUmaCategoria, // a action de redux
            busca: () => categoriasService.buscarUma(id), // busca da api dentro do fork
            textoCarregando: `Carregando categoria ${id}`, 
            textoErro: `Erro ao carregar categoria de ${id}`,
            textoSucesso: `Categoria ${id} carregada com sucesso`
        })
    }
})

export default categoriaListener;