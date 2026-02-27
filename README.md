# 🧠 TESTE PRÁTICO — Automação  
## Desafio 2 — Verificação de Horário de Funcionamento

Este projeto consiste em um script em JavaScript que verifica se a data e hora atual estão dentro do horário de funcionamento da empresa.

---

## 📅 Regras de Funcionamento

- **Segunda a Quinta-feira:** 08:00 às 20:00  
- **Sexta-feira:** 08:00 às 19:00  
- **Sábado e Domingo:** Fechado  
- **Feriados nacionais:** Fechado  

Os feriados são consultados automaticamente utilizando a API pública:

https://brasilapi.com.br/api/feriados/v1/{ANO}

---

## ⚙️ O que o script faz

O script:

✔ Verifica o dia da semana  
✔ Verifica se é final de semana  
✔ Consulta se a data atual é feriado  
✔ Valida o horário conforme o dia  
✔ Exibe no console se está DENTRO ou FORA do horário  

---

## 🖥️ Tecnologias utilizadas

- JavaScript
- Node.js (versão 18 ou superior)
- Fetch API (nativa no Node 18+)

---

## ▶️ Como executar o projeto

### 1️⃣ Instalar o Node.js

Baixe e instale a versão LTS em:

https://nodejs.org

---

### 2️⃣ Verificar se está instalado

No terminal, execute:
