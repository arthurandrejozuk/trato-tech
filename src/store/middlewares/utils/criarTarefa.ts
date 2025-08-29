import type { ICriarTarefa } from "../../../Interfaces";
import { createStandaloneToast } from "@chakra-ui/toast";

const { toast } = createStandaloneToast();

// Cria tarefa tem o objetivo de criar um chamado na API padronizado
export default async function criarTarefa({
    fork, 
    dispatch, 
    action, 
    busca,
    textoCarregando,
    textoErro,
    textoSucesso
}:ICriarTarefa){
    toast({
            title: "Carregando",
            description: textoCarregando,
            isClosable: true,
            duration: 2000,
            status: 'loading'
        });
        // Fork cria uma mini tarefa para lidar com a chamada assincrona
       const tarefa = fork(async (api) => {
        // faz a busca na API
        await api.delay(2000);
        // Busca da API
        return await busca();
       });

       const res = await tarefa.result;

       // Conferimos se retorna ok
       if(res.status === "ok"){
        // Colocando o toast no listener middleware
            toast({
                title: "Sucesso",
                description: textoSucesso,
                isClosable: true,
                duration: 1000,
                status: 'success'
            })
            // chamada do middleware
            dispatch(action(res.value))
       }

       if(res.status === "rejected") {
            toast({
                title: "Erro",
                description: textoErro,
                isClosable: true,
                duration: 3000,
                status: 'error'
            });
       }
       return res;
}