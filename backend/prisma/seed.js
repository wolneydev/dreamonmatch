const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Limpar dados existentes (opcional - descomente se quiser resetar)
  // await prisma.respostasSugeridas.deleteMany();
  // await prisma.perguntasSugeridas.deleteMany();

  // Criar perguntas sugeridas
  const perguntas = [
    {
      descricao: 'Como você costuma agir diante de desafios?',
      sugereJustificativa: true,
    },
    {
      descricao: 'O que mais motiva você no dia a dia?',
      sugereJustificativa: true,
    },
    {
      descricao: 'Em grupos, qual papel você tende a assumir?',
      sugereJustificativa: true,
    },
    {
      descricao: 'Como você lida com mudanças?',
      sugereJustificativa: true,
    },
    {
      descricao: 'O que mais valoriza em relacionamentos?',
      sugereJustificativa: true,
    },
    {
      descricao: 'Quando algo dá errado, você costuma:',
      sugereJustificativa: true,
    },
    {
      descricao: 'Qual ambiente faz você se sentir melhor?',
      sugereJustificativa: true,
    },
    {
      descricao: 'Como você toma decisões importantes?',
      sugereJustificativa: true,
    },
  ];

  console.log('📝 Creating suggested questions...');
  const perguntasCriadas = await Promise.all(
    perguntas.map((pergunta) =>
      prisma.perguntasSugeridas.create({
        data: pergunta,
      })
    )
  );

  console.log(`✅ Created ${perguntasCriadas.length} suggested questions`);

  // Criar respostas sugeridas para cada pergunta
  const respostas = [
    // Pergunta 1: Como você costuma agir diante de desafios?
    {
      perguntaSugeridaId: perguntasCriadas[0].id,
      descricao: 'Encaro de frente e aprendo no processo.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[0].id,
      descricao: 'Analiso com calma antes de tomar qualquer decisão.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[0].id,
      descricao: 'Busco apoio e opiniões de pessoas próximas.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[0].id,
      descricao: 'Adapto-me conforme a situação exige.',
    },
    // Pergunta 2: O que mais motiva você no dia a dia?
    {
      perguntaSugeridaId: perguntasCriadas[1].id,
      descricao: 'A sensação de crescimento pessoal.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[1].id,
      descricao: 'Estabilidade e segurança.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[1].id,
      descricao: 'Reconhecimento e valorização.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[1].id,
      descricao: 'Liberdade para criar e experimentar.',
    },
    // Pergunta 3: Em grupos, qual papel você tende a assumir?
    {
      perguntaSugeridaId: perguntasCriadas[2].id,
      descricao: 'Líder natural que organiza e direciona.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[2].id,
      descricao: 'Observador atento que contribui quando necessário.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[2].id,
      descricao: 'Mediador que busca harmonia entre as pessoas.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[2].id,
      descricao: 'Criador de ideias e novas possibilidades.',
    },
    // Pergunta 4: Como você lida com mudanças?
    {
      perguntaSugeridaId: perguntasCriadas[3].id,
      descricao: 'Vejo como oportunidades de evolução.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[3].id,
      descricao: 'Preciso de tempo para me adaptar.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[3].id,
      descricao: 'Avalio os impactos antes de aceitar.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[3].id,
      descricao: 'Abraço a mudança com entusiasmo.',
    },
    // Pergunta 5: O que mais valoriza em relacionamentos?
    {
      perguntaSugeridaId: perguntasCriadas[4].id,
      descricao: 'Confiança e lealdade.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[4].id,
      descricao: 'Comunicação clara e sincera.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[4].id,
      descricao: 'Afeto e conexão emocional.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[4].id,
      descricao: 'Respeito à individualidade.',
    },
    // Pergunta 6: Quando algo dá errado, você costuma:
    {
      perguntaSugeridaId: perguntasCriadas[5].id,
      descricao: 'Aprender com o erro e seguir em frente.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[5].id,
      descricao: 'Refletir bastante sobre o que poderia ter sido diferente.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[5].id,
      descricao: 'Conversar com alguém para aliviar a tensão.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[5].id,
      descricao: 'Recomeçar de forma diferente, sem se prender ao passado.',
    },
    // Pergunta 7: Qual ambiente faz você se sentir melhor?
    {
      perguntaSugeridaId: perguntasCriadas[6].id,
      descricao: 'Organizado e previsível.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[6].id,
      descricao: 'Tranquilo e silencioso.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[6].id,
      descricao: 'Cheio de pessoas e interações.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[6].id,
      descricao: 'Dinâmico e cheio de estímulos.',
    },
    // Pergunta 8: Como você toma decisões importantes?
    {
      perguntaSugeridaId: perguntasCriadas[7].id,
      descricao: 'Seguindo a intuição.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[7].id,
      descricao: 'Baseando-se em lógica e dados.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[7].id,
      descricao: 'Considerando sentimentos e impactos emocionais.',
    },
    {
      perguntaSugeridaId: perguntasCriadas[7].id,
      descricao: 'Avaliando possibilidades futuras.',
    },
  ];

  console.log('💬 Creating suggested answers...');
  await prisma.respostasSugeridas.createMany({
    data: respostas,
  });

  console.log(`✅ Created ${respostas.length} suggested answers`);
  console.log('✅ Seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

