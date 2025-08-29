import instance from "../common/config/api"

const bandeirasServices = {
    buscarPorId: async (bandeiraId: number[]) => {
      const query = new URLSearchParams();
      // Adiciona na query todos id de bandeiras
      bandeiraId.forEach(id => query.append('id', id.toString()));
      console.log(query.toString())
      const resposta = await instance.get(`/bandeiras?${query.toString()}`);
      console.log(resposta.data)
      return resposta.data;
    }
}
export default bandeirasServices;