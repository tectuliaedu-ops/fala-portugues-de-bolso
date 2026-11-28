export type Phrase = { pt: string; en: string; situation: string };
export type Level = { id: number; name: string; cefr: string; description: string; phrases: Phrase[] };

const raw: { name: string; cefr: string; description: string; groups: Record<string, string> }[] = [
  {
    name: "Primeiros Passos", cefr: "A1", description: "Cumprimentar, apresentar-se e pedir o essencial.",
    groups: {
      "Cumprimentos": `Bom dia, como está?|Good morning, how are you?
Boa tarde! Está tudo bem?|Good afternoon! Is everything fine?
Boa noite, até amanhã.|Good night, see you tomorrow.
Olá! Tudo bem contigo?|Hi! All good with you?
Estou bem, obrigado. E você?|I'm fine, thanks. And you?
Mais ou menos, estou um pouco cansado.|So-so, I'm a bit tired.
Muito prazer em conhecê-lo.|Very nice to meet you.
O prazer é todo meu.|The pleasure is all mine.
Há quanto tempo! Que bom ver-te.|Long time! Great to see you.
Com licença, posso entrar?|Excuse me, may I come in?`,
      "Apresentações": `Chamo-me Ana. E tu, como te chamas?|My name is Ana. And you, what's your name?
Sou de Lisboa, mas vivo no Porto.|I'm from Lisbon, but I live in Porto.
Tenho trinta anos.|I'm thirty years old.
Sou professora numa escola primária.|I'm a teacher at a primary school.
De onde é que você é?|Where are you from?
Estou em Portugal há dois meses.|I've been in Portugal for two months.
Falo um pouco de português.|I speak a little Portuguese.
Este é o meu marido, o João.|This is my husband, João.
Tenho dois filhos e um cão.|I have two children and a dog.
Estou a aprender português.|I'm learning Portuguese.`,
      "No Café": `Queria uma bica, por favor.|I'd like an espresso, please.
Um galão e um pastel de nata, se faz favor.|A milky coffee and a custard tart, please.
Pode trazer um copo de água?|Could you bring a glass of water?
Quanto é, por favor?|How much is it, please?
Posso pagar com cartão?|Can I pay by card?
Queria uma torrada com manteiga.|I'd like toast with butter.
É para levar, obrigado.|It's to take away, thanks.
Fica com o troco.|Keep the change.
Tem leite sem lactose?|Do you have lactose-free milk?
Esta mesa está livre?|Is this table free?`,
      "Pedir Ajuda": `Desculpe, pode ajudar-me?|Sorry, can you help me?
Não percebo. Pode repetir, por favor?|I don't understand. Can you repeat, please?
Pode falar mais devagar?|Can you speak more slowly?
Como se diz isto em português?|How do you say this in Portuguese?
O que significa esta palavra?|What does this word mean?
Fala inglês?|Do you speak English?
Onde fica a casa de banho?|Where is the bathroom?
Pode escrever, por favor?|Can you write it down, please?
Estou perdido.|I'm lost.
Muito obrigada pela ajuda.|Thank you very much for the help.`,
      "Despedidas": `Adeus, até logo!|Bye, see you later!
Até à próxima!|Until next time!
Tenho de ir embora.|I have to go.
Foi um prazer falar consigo.|It was a pleasure talking to you.
Bom fim de semana!|Have a good weekend!
Dê cumprimentos à sua família.|Give my regards to your family.
Vemo-nos amanhã?|See you tomorrow?
Boa viagem!|Have a good trip!
Fica bem!|Take care!
Manda-me uma mensagem quando chegares.|Text me when you arrive.`,
    },
  },
  {
    name: "Dia a Dia", cefr: "A2", description: "Compras, transportes, restaurantes e orientação na cidade.",
    groups: {
      "Compras": `Quanto custa esta camisola?|How much is this sweater?
Tem isto num tamanho maior?|Do you have this in a bigger size?
Posso experimentar?|Can I try it on?
Onde são os provadores?|Where are the fitting rooms?
Queria meio quilo de tomates.|I'd like half a kilo of tomatoes.
Dá-me um saco, por favor?|Can you give me a bag, please?
Está em promoção?|Is it on sale?
Só estou a ver, obrigada.|I'm just looking, thanks.
Pode embrulhar para oferta?|Can you gift-wrap it?
Posso trocar se não servir?|Can I exchange it if it doesn't fit?`,
      "Transportes": `A que horas parte o próximo comboio para Coimbra?|What time does the next train to Coimbra leave?
Queria um bilhete de ida e volta.|I'd like a return ticket.
Este autocarro vai para o centro?|Does this bus go to the centre?
Onde posso carregar o cartão Navegante?|Where can I top up the Navegante card?
Qual é a paragem mais próxima?|What's the nearest stop?
Pode avisar-me quando chegarmos?|Can you tell me when we arrive?
Para o aeroporto, por favor.|To the airport, please.
O metro está atrasado hoje.|The metro is late today.
Tenho de mudar de linha?|Do I have to change lines?
Quanto tempo demora a viagem?|How long does the trip take?`,
      "Restaurante": `Tem mesa para duas pessoas?|Do you have a table for two?
Pode trazer a ementa, por favor?|Could you bring the menu, please?
Qual é o prato do dia?|What's the dish of the day?
Para mim, o bacalhau à Brás.|For me, the bacalhau à Brás.
Sou vegetariano. O que me recomenda?|I'm vegetarian. What do you recommend?
Um copo de vinho tinto da casa.|A glass of house red wine.
Pode trazer a conta, se faz favor?|Could you bring the bill, please?
Estava tudo ótimo, obrigado.|Everything was great, thank you.
Tenho alergia a marisco.|I'm allergic to shellfish.
O couvert é pago à parte?|Is the cover charge paid separately?`,
      "Direções": `Desculpe, onde fica a estação?|Excuse me, where is the station?
Siga em frente e vire à esquerda.|Go straight ahead and turn left.
É perto ou longe daqui?|Is it near or far from here?
Fica a cinco minutos a pé.|It's five minutes on foot.
Na segunda rua, vire à direita.|At the second street, turn right.
Fica ao lado da farmácia.|It's next to the pharmacy.
Atravesse a praça e suba a rua.|Cross the square and go up the street.
Há uma multibanco aqui perto?|Is there an ATM near here?
Pode mostrar-me no mapa?|Can you show me on the map?
Estou à procura da Rua Augusta.|I'm looking for Rua Augusta.`,
      "Hotel": `Tenho uma reserva em nome de Silva.|I have a reservation under Silva.
A que horas é o pequeno-almoço?|What time is breakfast?
O quarto tem ar condicionado?|Does the room have air conditioning?
Qual é a palavra-passe do wi-fi?|What's the wi-fi password?
Pode chamar-me um táxi?|Can you call me a taxi?
A que horas tenho de fazer o check-out?|What time do I have to check out?
Posso deixar a bagagem aqui?|Can I leave my luggage here?
O chuveiro não funciona.|The shower isn't working.
Queria mais uma toalha, por favor.|I'd like one more towel, please.
Está incluída a taxa turística?|Is the tourist tax included?`,
    },
  },
  {
    name: "Vida em Portugal", cefr: "B1", description: "Saúde, serviços, trabalho, casa e chamadas.",
    groups: {
      "Saúde": `Queria marcar uma consulta no centro de saúde.|I'd like to book an appointment at the health centre.
Dói-me a cabeça desde ontem.|I've had a headache since yesterday.
Tenho febre e dores de garganta.|I have a fever and a sore throat.
Precisa de receita para este medicamento?|Do you need a prescription for this medicine?
Quantas vezes por dia devo tomar?|How many times a day should I take it?
Tenho o número de utente.|I have my health user number.
Sou alérgico à penicilina.|I'm allergic to penicillin.
Onde é a farmácia de serviço?|Where is the on-duty pharmacy?
Preciso de uma baixa médica.|I need a sick note.
Ligue para o SNS 24 se piorar.|Call SNS 24 if it gets worse.`,
      "Serviços": `Queria abrir uma conta no banco.|I'd like to open a bank account.
Que documentos preciso de trazer?|What documents do I need to bring?
Preciso do meu número de contribuinte.|I need my tax number.
Queria enviar esta encomenda para França.|I'd like to send this parcel to France.
Tenho de tirar senha?|Do I have to take a ticket?
Quanto tempo demora a chegar?|How long does it take to arrive?
Vim levantar uma carta registada.|I came to pick up a registered letter.
O cartão ficou retido na máquina.|The card got stuck in the machine.
Pode dar-me um comprovativo?|Can you give me a receipt?
Qual é o horário de atendimento?|What are the opening hours?`,
      "Trabalho": `Tenho uma entrevista de emprego amanhã.|I have a job interview tomorrow.
Trabalho aqui há três anos.|I've worked here for three years.
Qual é o horário de trabalho?|What are the working hours?
Posso sair mais cedo hoje?|Can I leave earlier today?
Estou a trabalhar num projeto novo.|I'm working on a new project.
Envio-lhe o relatório até sexta-feira.|I'll send you the report by Friday.
Vou tirar férias em agosto.|I'm taking holidays in August.
Pode rever este documento?|Can you review this document?
Estamos com muito trabalho esta semana.|We have a lot of work this week.
Vamos almoçar juntos?|Shall we have lunch together?`,
      "Casa": `Estou à procura de um apartamento T2.|I'm looking for a two-bedroom flat.
Quanto é a renda por mês?|How much is the rent per month?
As despesas estão incluídas?|Are the bills included?
É preciso pagar caução?|Do I need to pay a deposit?
Quando posso visitar a casa?|When can I visit the house?
O esquentador está avariado.|The water heater is broken.
Há infiltrações na parede da cozinha.|There's damp on the kitchen wall.
Os vizinhos fazem muito barulho.|The neighbours make a lot of noise.
O contrato é por quanto tempo?|How long is the contract?
Tem lugar de garagem?|Does it have a parking space?`,
      "Ao Telefone": `Estou? Quem fala?|Hello? Who's speaking?
Queria falar com o senhor Pereira.|I'd like to speak to Mr Pereira.
Um momento, vou passar a chamada.|One moment, I'll transfer the call.
Ele não está. Quer deixar recado?|He's not in. Do you want to leave a message?
Pode ligar-me mais tarde?|Can you call me later?
A rede está muito má.|The signal is very bad.
Desculpe, foi engano.|Sorry, wrong number.
Pode soletrar o seu apelido?|Can you spell your surname?
Fico a aguardar a sua resposta.|I'll wait for your reply.
Vou mandar-lhe uma mensagem com os detalhes.|I'll send you a message with the details.`,
    },
  },
  {
    name: "Conversas a Sério", cefr: "B2", description: "Opiniões, reclamações, reuniões e burocracia.",
    groups: {
      "Dar Opinião": `Na minha opinião, isso não faz sentido.|In my opinion, that doesn't make sense.
Concordo plenamente contigo.|I completely agree with you.
Não tenho bem a certeza disso.|I'm not quite sure about that.
Por um lado tens razão, mas por outro…|On one hand you're right, but on the other…
Acho que devíamos pensar melhor.|I think we should think it over.
Depende do ponto de vista.|It depends on the point of view.
Não estou nada de acordo.|I don't agree at all.
Parece-me uma boa ideia.|It seems like a good idea to me.
Sinceramente, prefiro a outra opção.|Honestly, I prefer the other option.
O que é que achas disto?|What do you think about this?`,
      "Reclamações": `Queria fazer uma reclamação.|I'd like to make a complaint.
Pode trazer o livro de reclamações?|Can you bring the complaints book?
Isto não corresponde ao que encomendei.|This doesn't match what I ordered.
Estou à espera há mais de uma hora.|I've been waiting for over an hour.
Gostaria de ser reembolsado.|I'd like a refund.
O produto veio danificado.|The product arrived damaged.
Não é a primeira vez que isto acontece.|It's not the first time this has happened.
Quero falar com o responsável.|I want to speak to the manager.
Espero que resolvam isto rapidamente.|I hope you sort this out quickly.
Agradeço a vossa compreensão.|Thank you for your understanding.`,
      "Reuniões": `Vamos começar a reunião?|Shall we start the meeting?
O objetivo de hoje é definir o orçamento.|Today's goal is to set the budget.
Posso acrescentar uma coisa?|May I add something?
Desculpe interromper, mas…|Sorry to interrupt, but…
Podemos voltar a esse ponto mais tarde.|We can come back to that point later.
Quem fica responsável por esta tarefa?|Who is responsible for this task?
Precisamos de cumprir o prazo.|We need to meet the deadline.
Vou partilhar o ecrã.|I'll share my screen.
Resumindo, temos três prioridades.|To sum up, we have three priorities.
Envio a ata por e-mail.|I'll send the minutes by email.`,
      "Vida Social": `Apetece-te ir jantar fora no sábado?|Do you fancy eating out on Saturday?
Combinamos às oito na Baixa?|Shall we meet at eight downtown?
Desculpa, já tenho planos.|Sorry, I already have plans.
Fica para a próxima, combinado?|Next time then, deal?
Vou levar uma garrafa de vinho.|I'll bring a bottle of wine.
Que tal irmos à praia no domingo?|How about going to the beach on Sunday?
Estás convidado para os meus anos.|You're invited to my birthday.
Foi uma noite muito divertida.|It was a really fun night.
Já não nos víamos há imenso tempo.|We hadn't seen each other in ages.
Temos de repetir isto mais vezes.|We have to do this more often.`,
      "Burocracia": `Queria pedir a autorização de residência.|I'd like to apply for a residence permit.
Já fiz o agendamento online.|I've already booked online.
Falta-me algum documento?|Am I missing any document?
É preciso reconhecer a assinatura?|Does the signature need to be certified?
Onde posso pedir uma certidão?|Where can I request a certificate?
O processo ainda está em análise.|The process is still under review.
Qual é o prazo para entregar?|What's the deadline to submit?
Tenho de ir às Finanças atualizar a morada.|I have to go to the tax office to update my address.
Pode dar-me o comprovativo de entrega?|Can you give me proof of submission?
Isto tem de ser tratado presencialmente?|Does this have to be done in person?`,
    },
  },
  {
    name: "Como um Nativo", cefr: "C1", description: "Expressões, negociação, debate, emoções e tom informal.",
    groups: {
      "Expressões": `Isso é canja!|That's a piece of cake!
Estou feito ao bife.|I'm in big trouble.
Não percebo patavina.|I don't understand a thing.
Ele tem muita lata.|He's got a lot of nerve.
Vamos com calma, devagar se vai ao longe.|Let's take it easy, slow and steady.
Estás a gozar comigo?|Are you kidding me?
Isso é chover no molhado.|That's stating the obvious.
Ficou tudo em águas de bacalhau.|It all came to nothing.
Meteu o pé na argola.|He put his foot in it.
Quem não arrisca não petisca.|Nothing ventured, nothing gained.`,
      "Negociação": `Estamos dispostos a rever as condições.|We're willing to review the terms.
Esse valor está acima do nosso orçamento.|That amount is above our budget.
Conseguem fazer um desconto?|Can you give a discount?
Se aumentarem o volume, baixamos o preço.|If you increase the volume, we'll lower the price.
Precisamos de garantias por escrito.|We need guarantees in writing.
Proponho que dividamos a diferença.|I propose we split the difference.
Essa é a nossa última oferta.|That's our final offer.
Vamos analisar e damos uma resposta.|We'll review it and get back to you.
Parece-me um acordo justo para ambas as partes.|It seems a fair deal for both sides.
Podemos avançar com o contrato.|We can go ahead with the contract.`,
      "Debate": `Permita-me discordar.|Allow me to disagree.
Esse argumento não se sustenta.|That argument doesn't hold up.
Os dados apontam noutra direção.|The data points in another direction.
Não podemos generalizar.|We can't generalise.
É uma questão bastante complexa.|It's quite a complex issue.
Convém não esquecer o contexto.|It's worth not forgetting the context.
Ainda assim, há que reconhecer que…|Even so, one must recognise that…
Isso levanta outra questão.|That raises another question.
Vamos ao que interessa.|Let's get to the point.
No fundo, estamos a dizer o mesmo.|Deep down, we're saying the same thing.`,
      "Emoções": `Estou mesmo farto disto.|I'm really fed up with this.
Fiquei de boca aberta.|I was speechless.
Tenho saudades tuas.|I miss you.
Que alívio!|What a relief!
Fiquei muito sensibilizado com o teu gesto.|I was very touched by your gesture.
Não te preocupes, vai correr tudo bem.|Don't worry, it'll all be fine.
Estou com os nervos à flor da pele.|My nerves are on edge.
Que pena não poderes vir.|What a shame you can't come.
Estou tão orgulhosa de ti!|I'm so proud of you!
Lamento imenso o que aconteceu.|I'm deeply sorry about what happened.`,
      "Tom Informal": `Isso é mesmo fixe!|That's really cool!
Bora lá!|Let's go!
Estou cheio de pica.|I'm really pumped.
Que seca de reunião.|What a boring meeting.
Ya, pode ser.|Yeah, could be.
Não há crise.|No worries.
Estou a morrer de fome, vamos petiscar?|I'm starving, shall we grab some snacks?
Ele é um gajo porreiro.|He's a nice guy.
Deixa estar, eu pago.|Never mind, I'll pay.
Isso foi brutal!|That was awesome!`,
    },
  },
];

export const levels: Level[] = raw.map((l, i) => ({
  id: i + 1,
  name: l.name,
  cefr: l.cefr,
  description: l.description,
  phrases: Object.entries(l.groups).flatMap(([situation, text]) =>
    text.split("\n").map((line) => {
      const [pt = "", en = ""] = line.split("|");
      return { pt, en, situation };
    }),
  ),
}));
