import styled from "styled-components";
import Banner from "../components/Banner";
import Select from "../components/Select";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { carregarPagamento, finalizarPagamento } from "../store/reducers/carrinho";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import type { ICartao } from "../Interfaces";


const Section = styled.section`
    
  display: flex;
  flex: 1;
  flex-direction: column;
    

.forma {
  text-align: left;
  font-size: 20px;
  width: 100%;
}

.dados {
  align-items: flex-start;
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: flex-start;
  margin: 0 auto;
  max-width: 500px;
  min-width: calc(200px);
  padding: 30px 0px;
  text-align: left;
  width: 50%;
  select,
  input {
    width: 100%;
  }
}

.content {
  align-items: flex-start;
  background-color: white;
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: center;
  margin: 30px 0;
  padding: 20px 0px;
  width: 100%;
  > p {
    font-size: 20px;
  }
}

.finalizar {
  margin: 0 auto;
}

  .button{
            border: none;
            padding: 20px 28px;
            background-color: #1875E8;
            color: white;
            font-size: 20px;
            cursor: pointer;
            &:disabled {
              background-color: #165aad54;
            }
            &:disabled:hover{
              cursor: initial;
            }
          }


`

export default function Pagamentos(){

    const dispatch = useDispatch();

    // valor padrão de formaDePagamento
    const [formaDePagamento, setFormaDePagamento] = useState('-');
    // inicializa o um state para cartão
    const [cartao, setCartao] = useState<ICartao>();

    const usuario = useSelector((state: RootState) => state.usuario); // pega o estado de usuario do redux
    const total = useSelector((state: RootState) => state.carrinho.total); // pega o estado de carrinho total do redux

    const precoFinal = formaDePagamento !== "-" ? (total * (cartao?.taxa || 1)).toFixed(2) : total;
    
    function mudarFormaDePagamento(evento: React.ChangeEvent<HTMLSelectElement>) {
      if(evento.target.value === '-') return setFormaDePagamento('-');

      const cartao = usuario.cartoes.find((cartao: ICartao) => cartao.id.toString() === evento.target.value); // seleciona o cartão de usuário
      const cartaoId = cartao?.id.toString(); // Pega o id para inserir na forma de pagamento

      setFormaDePagamento(cartaoId || '-');
      setCartao(cartao);
     
    } 

    function finalizar() {
      dispatch(finalizarPagamento({ valorTotal: Number(precoFinal), formaDePagamento: cartao || Object() }));
    }

    useEffect(() => {
      dispatch(carregarPagamento()) //Busca as informações de usuario para pagamento
    },[dispatch]);

    return(
        <Section>
            <Banner />
            <div className="dados">
                <p className="forma">Olá {usuario.nome}! Escolha a forma de pagamento: </p>
                <Select value={formaDePagamento} onChange={mudarFormaDePagamento}>
                    <option value="-">
                        Forma de pagamento
                    </option>
                    {usuario?.cartoes.map((cartao: ICartao) => (
                      <option key={cartao.id} value={cartao.id}>
                          {cartao.nome}
                      </option>
                    ))}
                </Select>
                <div className="content">
                    {formaDePagamento !== '-' &&(
                      <>
                        <p>
                          A forma de pagamento {formaDePagamento}: taxa de {cartao?.taxa}x 
                        </p>
                        <p>
                          O saldo deste cartão é de R$ {cartao?.saldo}
                        </p>
                      </>
                    )}
                    <p>Total com taxas: R$ {precoFinal}</p>
                </div>
                <div>
                    <button onClick={finalizar} disabled={precoFinal === 0 || formaDePagamento === "-"} className="button">
                        Finalizar compra
                    </button>
                </div>
            </div> 
        </Section>
    )
}