import instance from "../common/config/api"

const usuariosServices = {
    buscarPorId: async (id: number) => {
        const usuario = await instance.get(`/usuarios/${id}`)
        return usuario.data;
    }
}

export default usuariosServices;