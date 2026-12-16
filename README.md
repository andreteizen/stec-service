# STEC Engenharia

Site institucional em Next.js, com informações sobre a empresa, áreas de atuação e formulário de contato. Textos, canais de atendimento e imagens foram revisados com base no [site anterior da STEC](https://www.steceng.com.br/).

## Desenvolvimento

```powershell
npm ci
npm run dev
```

Acesse [localhost:3000](http://localhost:3000). Para validar as alterações, execute `npm run lint` e `npm run build`.

## Formulário de contato

Defina as variáveis abaixo no ambiente da hospedagem ou em um arquivo local `.env.local`, sem versionar as credenciais:

| Variável | Finalidade |
| --- | --- |
| `RESEND_API_KEY` | Chave de envio da Resend |
| `CONTACT_FROM` | Endereço remetente autorizado no domínio verificado da Resend |
| `CONTACT_TO` | Endereço que receberá as mensagens do site |

Sem essas variáveis, o formulário informa que a mensagem não pôde ser enviada; o telefone e o e-mail publicados continuam disponíveis.
