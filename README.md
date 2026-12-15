# CutCheck

App de agendamento para barbearias (Android e iOS), feito com React Native + Expo.

- **Cliente:** encontra barbearias, favorita, escolhe o serviço, agenda dia e horário e pode cancelar escrevendo o motivo.
- **Barbearia:** vê os próximos agendamentos, cadastra serviços e preços, define dias e horário de atendimento e pode cancelar um agendamento escrevendo o motivo.

> Ainda não há backend: os dados ficam em memória (`src/services/mockData.ts`) e voltam ao estado inicial quando o app reinicia.

## Como rodar

Precisa do [Node.js](https://nodejs.org) (versão 18 ou mais nova).

```bash
npm install
```

**No navegador** (jeito mais rápido de ver as telas):

```bash
npm run web
```

Abre em `http://localhost:8081`. Para ver com cara de celular, abra as ferramentas do desenvolvedor (F12) e ative o modo de dispositivo (Ctrl+Shift+M).

**No Android** (precisa do Android Studio com um emulador, ou de um celular com depuração USB ativada):

```bash
npm run android
```

**No iPhone** (só em Mac, com o Xcode instalado):

```bash
npm run ios
```

Na primeira vez, `android` e `ios` compilam o app nativo e podem levar vários minutos.

### Contas de teste

| Perfil | E-mail | Senha |
|---|---|---|
| Cliente | `cliente@cutcheck.com` | `123456` |
| Barbearia | `barbearia@cutcheck.com` | `123456` |

Também dá para criar uma conta nova em **Cadastre-se**. Marcando "Cadastrar-se como barbearia?", o cadastro pede os dados da barbearia num segundo passo.

## Telas

O design de referência está em [`docs/design/`](docs/design).

| Fluxo | Telas |
|---|---|
| Entrada | Login, Cadastro, Cadastro da barbearia |
| Cliente | Início (barbearias), Check-ins / Favoritos, Serviços da barbearia, Horários, Check-in finalizado |
| Barbearia | Início (agendamentos), Serviços, Horário de atendimento |
| Ambos | Detalhes do check-in (com cancelamento), Perfil, Notificações, Configurações, menu lateral |

## Estrutura

```
src/
  @types/        modelos (User, Barbershop, Service, Appointment) e rotas
  components/    componentes visuais reutilizáveis
  contexts/      AppContext: estado global e as ações (login, agendar, cancelar...)
  hooks/         useAppToast
  routes/        rotas de entrada, do cliente e da barbearia
  screens/       auth/, client/, barber/, shared/
  services/      mockData.ts: dados de exemplo
  styles/        tema (cores e fontes)
  utils/         formatação de datas e valores, cálculo de horários livres
```

Para ligar o backend, a ideia é trocar a implementação das funções do `AppContext` por chamadas à API. As telas usam só o hook `useApp()` e não precisam mudar.
