import { forwardRef, type Ref } from "react"
import styled from "styled-components";

interface ISelect extends React.SelectHTMLAttributes<HTMLSelectElement> {
    children: React.ReactNode

}

const Styled = styled.select`
    
    
        border: none;
        border-radius: 5px;
        font-size: 20px;
        min-width: 200px;
        outline: #1a95f0;
        transition: .2s ease-in-out;
        padding: 12px 0px;
        margin-top: 12px;
        &:focus {
            outline: 2px solid #1a95f0;
        }
    

`
//Componente select utilizado na pagina de pagamento
function Select({children, ...rest}: ISelect, ref: Ref<HTMLSelectElement>){
    return(
        <Styled  
        ref={ref}
        {...rest}>
            {children}
        </Styled>
    )    
}


export default forwardRef(Select);