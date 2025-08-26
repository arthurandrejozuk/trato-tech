import instance from "../common/config/api"

const itensService = {
    buscar: async () => {
        const itens = await instance.get("/itens")
        return itens.data
    },
    buscarDeCategorias: async (nomeCategoria: string) => {
        const res = await instance.get(`itens?categoria=${nomeCategoria}`)
        return res.data;
    }
}

export default itensService;