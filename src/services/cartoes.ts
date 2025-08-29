import instance from "../common/config/api"

const cartoesServices = {
    buscarPorIdUsuario: async (usuarioId:number) => {
        // inserindo um query para cartões de usuarioId
        const res = await instance.get(`/cartoes?usuarioId=${usuarioId}`)
        return res.data;
    }
}

export default cartoesServices;