
import { createAction, createSlice } from "@reduxjs/toolkit";
import type { ICartao, ItemCarrinho } from "../../Interfaces";
import { createStandaloneToast } from "@chakra-ui/toast";


const initialState:{ itemCarrinho: ItemCarrinho[], total: number } = { itemCarrinho: [], total: 0};

const {toast} = createStandaloneToast();

export const carregarPagamento = createAction('carrinho/carregarPagamento');
export const finalizarPagamento = createAction<{
  valorTotal: number;
  formaDePagamento: ICartao;
}>('carrinho/finalizarPagamento');

const carrinhoSlice = createSlice({
    name: "carrinho",
    initialState,
    reducers: {
   mudarCarrinho: (state, { payload }) => {
        const itemExist = state.itemCarrinho.some((item: ItemCarrinho) => item.id == payload);

            if (!itemExist) {
                state.itemCarrinho.push({ id: payload, quantidade: 1 });
            } else {
                state.itemCarrinho = state.itemCarrinho.filter(item => item.id !== payload);
            }
        },
        // Adiciona ou tira quantidade do produto
        mudarQuantidade: (state, { payload }) => {
            state.itemCarrinho.map(itemNoCarrinho => {
                // verifica se é o item correto
                if (itemNoCarrinho.id === payload.id) itemNoCarrinho.quantidade += payload.quantidade; // a quantidade pode ser + ou -
                
                return itemNoCarrinho;

            })
        },
        // apenas volta para o estado inicial, um [] vazio
        resetarCarrinho: () => {
            
            
            toast({
                title: "Sucesso",
                description: "Compras realizadas com sucesso",
                isClosable: true,
                duration: 2000,
                status: 'success'
            })
            return initialState
        
        },
        mudarTotal: (state, {payload}) => {
            state.total = payload
        }
    },
    extraReducers: builder => {
        builder
        .addCase(resetarCarrinho.type, 
        () => {
          
        })
    }
});

export const { mudarCarrinho, mudarQuantidade, resetarCarrinho, mudarTotal } = carrinhoSlice.actions

export default carrinhoSlice.reducer;