async function verificarHorarioFuncionamento() {
  const agora = new Date();

  const ano = agora.getFullYear();
  const diaSemana = agora.getDay(); // 0 = Domingo, 1 = Segunda ... 6 = Sábado
  const hora = agora.getHours();
  const minutos = agora.getMinutes();

  const dataFormatada = agora.toISOString().split("T")[0]; // YYYY-MM-DD

  // 🔹 1. Verificar se é final de semana
  if (diaSemana === 0 || diaSemana === 6) {
    console.log("❌ Fora do horário de funcionamento (Final de semana).");
    return;
  }

  // 🔹 2. Verificar se é feriado
  try {
    const resposta = await fetch(`https://brasilapi.com.br/api/feriados/v1/${ano}`);
    const feriados = await resposta.json();

    const ehFeriado = feriados.some(f => f.date === dataFormatada);

    if (ehFeriado) {
      console.log("❌ Fora do horário de funcionamento (Feriado).");
      return;
    }
  } catch (erro) {
    console.log("⚠️ Não foi possível verificar feriados. Continuando validação...");
  }

  // 🔹 3. Verificar horário por dia da semana
  let dentroHorario = false;

  // Segunda (1) a Quinta (4)
  if (diaSemana >= 1 && diaSemana <= 4) {
    if (hora >= 8 && hora < 20) {
      dentroHorario = true;
    }
  }

  // Sexta (5)
  if (diaSemana === 5) {
    if (hora >= 8 && hora < 19) {
      dentroHorario = true;
    }
  }

  // 🔹 4. Resultado final
  if (dentroHorario) {
    console.log("✅ Estamos DENTRO do horário de funcionamento.");
  } else {
    console.log("❌ Estamos FORA do horário de funcionamento.");
  }
}

verificarHorarioFuncionamento();