import type { SagaIterator } from './../../../node_modules/@redux-saga/types/types/index.d';
import { call, delay, put, takeLatest } from "redux-saga/effects";
import { adicionarTodasAsCategorias, carregarCategorias } from "../reducers/categorias";
import { createStandaloneToast } from "@chakra-ui/toast";
import categoriasService from "../../services/categoria";
import type { ICategoria } from "../../Interfaces";


const { toast } = createStandaloneToast();

// Criamos o worker
// dentro de uma função generator, que segura a chamada

function* observarCategorias(){
        toast({
            title: "Carregando",
            description: 'Carregando categorias',
            isClosable: true,
            duration: 2000,
            status: 'loading'
        });
        try{
            // cria um delay entre carregar e sucesso
            yield delay(1000);
            const categorias: ICategoria[] = yield call(categoriasService.buscar);
            // após buscar, adiciona as categorias
            yield put(adicionarTodasAsCategorias(categorias));
            toast({
                   title: "Sucesso",
                   description: 'Categorias carregadas com sucesso',
                   isClosable: true,
                   duration: 2000,
                   status: 'success'
               })
        } catch(erro: any) {
            toast({
              title: "Erro",
              description: `Erro: ${erro}; ao carregar categorias`,
              isClosable: true,
              duration: 3000,
              status: 'error'
          });
        }
}

// watcher escuta a action carregarCategorias
export function* categoriasSaga(): SagaIterator{
    
    const tarefa = yield takeLatest(carregarCategorias, observarCategorias);
    // deixa de escutar assim que adicionarTodasAsCategorias é chamada
    yield takeLatest(adicionarTodasAsCategorias, () => tarefa.cancel())

}