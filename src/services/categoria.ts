import instance from "../common/config/api"

const categoriasService = { 
    buscar: async () => {
        const resposta = await instance.get('/categorias');
        return resposta.data;
    },
    buscarUma: async (id?: string) => {
        const resposta = await instance.get(`/categorias/${id}`);
        return resposta.data;
    }
}


export default categoriasService;