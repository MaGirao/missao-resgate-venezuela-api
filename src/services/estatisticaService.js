import { estatisticaRepository } from '../repositories/estatisticaRepository.js';

const initialStatusCounts = {
  DESAPARECIDA: 0,
  EM_BUSCA: 0,
  LOCALIZADA: 0,
  REENCONTRADA: 0,
};

const estatisticaService = {
  async getGeneralStatistics() {
    const [
      totalPessoas,
      groupedByStatus,
      pessoasComAvistamentos,
      totalAvistamentos,
      totalLocaisApoio,
    ] = await estatisticaRepository.getGeneralStatistics();

    const porStatus = groupedByStatus.reduce(
      (counts, item) => ({
        ...counts,
        [item.status]: item._count._all,
      }),
      { ...initialStatusCounts },
    );

    return {
      pessoas: {
        total: totalPessoas,
        por_status: porStatus,
        com_avistamentos: pessoasComAvistamentos,
        sem_avistamentos: totalPessoas - pessoasComAvistamentos,
      },
      avistamentos: {
        total: totalAvistamentos,
      },
      locais_apoio: {
        total: totalLocaisApoio,
      },
      gerado_em: new Date().toISOString(),
    };
  },
};

export { estatisticaService };
