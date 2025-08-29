import type { ActionCreatorWithPayload, ForkedTask, ForkedTaskExecutor, ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";


export interface Item {
    titulo: string;
    descricao: string;
    foto: string;
    favorito: boolean;
    preco: number;
    id: string;
    categoria: string;
    carrinho?: boolean;
    quantidadeItem?: number;
}

export interface ICriarTarefa {
    dispatch: ThunkDispatch<unknown, unknown, UnknownAction>
    fork: <T>(executor: ForkedTaskExecutor<T>, options?: any | undefined) => ForkedTask<T>
    action: ActionCreatorWithPayload<any, any>;
    busca: (id?: string) => Promise<any>;
    textoCarregando: string,
    textoSucesso: string,
    textoErro: string
}

export interface IBanner {
    title?: string,
    paragraph?: string,
    children?: React.ReactNode
    img?: string
    noImg?: boolean
    anunciar?: boolean
}

// export interface RootState {
//     carrinho: Item[];
// }

export interface ItemCarrinho  {
    id: string
    quantidade: number
}
export interface ICategoria {
        id: string,
        img: string,
        title: string
}

export interface IUsuario {
    id:number,
    nome:string,
    cartoes: ICartao[]
}

export interface ICartao {
    nome: string,
    bandeiraId: number,
    saldo: number,
    taxa: number,
    usuarioId:number,
    bandeiraNome: string,
    id: number
}