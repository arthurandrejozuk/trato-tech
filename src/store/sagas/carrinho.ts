
import { call, delay, put, select, takeEvery, takeLatest, type SagaReturnType } from "redux-saga/effects";
import { carregarPagamento, finalizarPagamento, mudarCarrinho, mudarQuantidade, mudarTotal, resetarCarrinho } from "../reducers/carrinho";
import usuariosServices from "../../services/usuarios";
import cartoesServices from "../../services/cartoes";
import bandeirasServices from "../../services/bandeira";
import { adicionarUsuario } from "../reducers/usuario";
import type { ICartao, Item, ItemCarrinho } from "../../Interfaces";
import type { SagaIterator } from "redux-saga";
import { createStandaloneToast } from "@chakra-ui/toast";


const usuarioLogado = 1;
const { toast } = createStandaloneToast();

// Cria o worker de saga para carregar pagamento
function* carregarPagamentoSaga(): SagaIterator{
   try {
     // Pega o usuario e os cartões de usuario logado, neste caso, de id 1
    const usuario = yield call(usuariosServices.buscarPorId, usuarioLogado);
    const cartoes = yield call(cartoesServices.buscarPorIdUsuario, usuarioLogado);
    // Pega o id de bandeiraId para associar o objeto de bandeiras com cartões 
    const bandeiraIds = cartoes.map((cartao: ICartao) => cartao.bandeiraId);
    const bandeiras: SagaReturnType<typeof bandeirasServices.buscarPorId> = yield call(bandeirasServices.buscarPorId, bandeiraIds);
    const cartoesComBandeiras = cartoes.map((cartao: { bandeiraId: number; }) => {
    const bandeiraDoCartao = bandeiras.find((bandeira: { id: string; }) => bandeira.id === cartao.bandeiraId.toString());
    // retorna um objeto com informações de cartão, além da taxa, que vem da bandeira do cartão e o nome da bandeira
    return { 
        ...cartao, 
        taxa: bandeiraDoCartao?.taxa ?? 0, 
        bandeiraNome: bandeiraDoCartao?.nome ?? "Desconhecida" 
        };
    });
    // E adiciona usuario com seus cartões
    yield put(adicionarUsuario({ ...usuario, cartoes: cartoesComBandeiras }))
    console.log();
  } catch(err) {
     console.log(err)
  }
}

function* calcularTotal(): SagaIterator{
  yield delay(500);
  const state = yield select();
  const total = state.carrinho.itemCarrinho.reduce((total: number, itemNoCarrinho: ItemCarrinho) => {
              const item = state.itens.find((item:Item) => item.id === itemNoCarrinho.id);
              // Caso ele encontre 
              if (item) {
                  // ele vai pegar o total (zero, no momento) e coloca o preço do item, vezes a quantidade no carrinho
                 return total + item.preco * itemNoCarrinho.quantidade;    
          
              }
            
          }, 0);
          yield put(mudarTotal(total));
}

function* finalizarPagamentoSaga({ payload }: { payload: { valorTotal: number, formaDePagamento: ICartao } }) :SagaIterator {
  const { valorTotal, formaDePagamento } = payload;

  if (valorTotal > formaDePagamento.saldo) {
    yield call(toast, {
      title: "Erro",
      description: `Erro: saldo insuficiente (${formaDePagamento.saldo})`,
      isClosable: true,
      duration: 3000,
      status: 'error'
    });
  } else {
    yield call(toast, {
      title: "Sucesso",
      description: 'Compra realizada com sucesso',
      isClosable: true,
      duration: 2000,
      status: 'success'
    });
    yield put(resetarCarrinho());
  }
}


// cria o watcher de carrinho saga
export function* carrinhoSaga(){
    yield takeLatest(carregarPagamento, carregarPagamentoSaga);
    yield takeEvery([mudarQuantidade, mudarCarrinho], calcularTotal);
    yield takeLatest(finalizarPagamento, finalizarPagamentoSaga);
}