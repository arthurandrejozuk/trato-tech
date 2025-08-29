// import styled from "styled-components"
import Banner from "../components/Banner"
import { useSelector } from "react-redux"
import Cards from "../components/Cards";
import Card from "../components/Card";
import styled from "styled-components";
import { type Item, type ItemCarrinho } from "../Interfaces";
import type { RootState } from "../store";
import { useNavigate } from "react-router-dom";
// import Card from "../components/Card";
// const Section = styled.section`
    
    
const Section = styled.section`
    
    .total_pagamento{
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
        padding: 32px;
        background-color: aliceblue;
        font-size: 24px;
        p{
            color: #1875E8;
        }
        span{
            color: black;
            font-weight: 500;
        }
    }
    .button_pagamento{
        display: flex;
        align-items: center;
        justify-content: center;
        button{
            width: 100%;
            border: none;
            color: #494949;
            padding: 16px;
            font-weight: 600;
            font-size: 24px;
            cursor: pointer;
            transition: 200ms;
        }
        button:hover{
            background-color: #358bf3;
            color: white
        }
    }

`
// `
interface carrinhoItem extends ItemCarrinho, Item{}


export default function Carrinho() {


    const navigate = useNavigate()
    // leva para fase final de pagamento
    function comprar(){
        navigate('/pagamento')
    }

const { carrinho, total } = useSelector((state: RootState): {
    carrinho: carrinhoItem[],
    total: number
} => {
    const regExp = new RegExp(state.busca ?? "", "i");

    const carrinhoReduce: carrinhoItem[] = state.carrinho.itemCarrinho
        .map((itemNoCarrinho) => {
            const item = state.itens.find((i) => i.id === itemNoCarrinho.id);
            if (item && item.titulo.match(regExp)) {
                return {
                    ...item,
                    quantidade: itemNoCarrinho.quantidade, // sempre presente
                };
            }
            return null;
        })
        .filter((i): i is carrinhoItem => i !== null);

    return {
        carrinho: carrinhoReduce,
        total: state.carrinho.total,
    };
});

    return (
        <Section>
            <Banner noImg title="Seu carrinho" paragraph="Confira produtos que você adicionou ao carrinho.">
                <button>Finalizar compras</button>
            </Banner>
            <Cards>
                {carrinho.map(item => (
                    <Card
                        quantidadeItem={item.quantidade}
                        carrinho={true}
                        categoria=""
                        descricao={item.descricao}
                        favorito
                        preco={item.preco}
                        titulo={item.titulo}
                        id={item.id}
                        foto={item.foto}
                    />
                ))}
            </Cards>
             <div className="total_pagamento">
                <p>Total: <span>R$ {total.toFixed(2)}</span></p>
            </div>
            <div className="button_pagamento">
                <button onClick={() => comprar()}>
                    Finalizar compra
                </button>
            </div>
        </Section>
    )
}