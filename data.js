// ============================================================
// WIKI COMPLETA — Lord of the Mysteries
// Fontes: Fandom Wiki, Baidu Baike, CBR, comunidade de fãs
// ============================================================

const wikiData = {

  // ========================================================
  // AS 22 TRILHAS COM SEQUÊNCIAS 9 → 0
  // ========================================================
  pathways: [
    { name: "Trilha do Louco", en: "Fool Pathway", deity: "O Louco", sequences: ["Vidente","Palhaço","Mago","Sem Rosto","Marionetista","Feiticeiro Bizarro","Erudito do Passado","Invocador de Milagres","Servo dos Mistérios","O Louco"], acting: "Aja como um vidente: adivinhe, engane a percepção, manipule ilusões.", wiki: "https://lordofthemysteries.fandom.com/wiki/Fool_Pathway" },
    { name: "Trilha da Porta", en: "Door Pathway", deity: "O Louco (relacionado)", sequences: ["Aprendiz","Mestre de Truques","Astrólogo","Escriba","Viajante","Feiticeiro dos Segredos","Errante","Andarilho Planar","Chave das Estrelas","Porta"], acting: "Atue como alguém que atravessa barreiras: viaje, teletransporte-se, explore espaços ocultos.", wiki: "https://lordofthemysteries.fandom.com/wiki/Door_Pathway" },
    { name: "Trilha do Erro", en: "Error Pathway", deity: "O Erro", sequences: ["Ladrão","Trapaceiro","Decifrador","Ladrão de Fogo","Ladrão de Sonhos","Parasita","Mentor do Engano","Cavalo de Troia do Destino","Verme do Tempo","Erro"], acting: "Aja como um ladrão/trapaceiro: roube, engane, cometa fraudes.", wiki: "https://lordofthemysteries.fandom.com/wiki/Error_Pathway" },
    { name: "Trilha do Sol", en: "Sun Pathway", deity: "Sol Ardente Eterno", sequences: ["Bardo","Suplicante da Luz","Sacerdote Solar","Notário","Sacerdote da Luz","Sem Sombra","Mentor da Justiça","Buscador da Luz","Anjo Branco","Sol"], acting: "Aja como um bardo/celebrante: cante, purifique, traga luz.", wiki: "https://lordofthemysteries.fandom.com/wiki/Sun_Pathway" },
    { name: "Trilha do Tirano", en: "Tyrant Pathway", deity: "Senhor das Tempestades", sequences: ["Marinheiro","Homem da Fúria","Navegador","Abençoado pelo Vento","Cantor do Oceano","Intercessor Cataclísmico","Rei do Mar","Calamidade","Deus do Trovão","Tirano"], acting: "Aja como um marinheiro: navegue, enfrente tempestades, domine o mar.", wiki: "https://lordofthemysteries.fandom.com/wiki/Tyrant_Pathway" },
    { name: "Trilha da Torre Branca", en: "White Tower Pathway", deity: "Deus do Conhecimento e da Sabedoria", sequences: ["Leitor","Estudante de Raciocínio","Detetive","Polímata","Mestre de Misticismo","Profeta","Cognoscente","Anjo da Sabedoria","Olho Onisciente","Torre Branca"], acting: "Aja como um leitor/estudioso: leia, raciocine, busque conhecimento.", wiki: "https://lordofthemysteries.fandom.com/wiki/White_Tower_Pathway" },
    { name: "Trilha do Enforcado", en: "Hanged Man Pathway", deity: "Deus Todo-Poderoso (relacionado)", sequences: ["Suplicante Secreto","Ouvinte","Asceta das Sombras","Bispo da Rosa","Pastor","Cavaleiro Negro","Templário da Trindade","Presbítero Profano","Anjo Sombrio","Enforcado"], acting: "Aja como um mártir/sacrificado: conecte-se ao espiritual, sacrifique-se.", wiki: "https://lordofthemysteries.fandom.com/wiki/Hanged_Man_Pathway" },
    { name: "Trilha da Escuridão", en: "Darkness Pathway", deity: "Deusa da Noite Eterna", sequences: ["Insone","Poeta da Meia-Noite","Pesadelo","Consolador de Almas","Bruxo Espiritual","Vigia Noturno","Bispo do Horror","Servo do Ocultamento","Cavaleiro do Infortúnio","Escuridão"], acting: "Aja como alguém que não dorme: fique acordado, entre em sonhos, traga pesadelos.", wiki: "https://lordofthemysteries.fandom.com/wiki/Darkness_Pathway" },
    { name: "Trilha da Morte", en: "Death Pathway", deity: "Deus da Morte", sequences: ["Coveiro","Médium","Guia Espiritual","Porteiro","Imortal","Barqueiro","Cônsul da Morte","Imperador Pálido","Morte"], acting: "Aja como um coveiro: lide com a morte, guie almas.", wiki: "https://lordofthemysteries.fandom.com/wiki/Death_Pathway" },
    { name: "Trilha do Gigante do Crepúsculo", en: "Twilight Giant Pathway", deity: "Deus do Combate", sequences: ["Guerreiro","Gladiador","Mestre de Armas","Paladino da Aurora","Guardião","Caçador de Demônios","Cavaleiro de Prata","Glória","Mão de Deus","Gigante do Crepúsculo"], acting: "Aja como um guerreiro: lute, treine, proteja.", wiki: "https://lordofthemysteries.fandom.com/wiki/Twilight_Giant_Pathway" },
    { name: "Trilha da Demônia", en: "Demoness Pathway", deity: "Calamidade da Destruição", sequences: ["Assassino","Instigador","Bruxa","Demônia do Prazer","Demônia da Aflição","Demônia do Desespero","Demônia do Não-Envelhecimento","Catástrofe","Apocalipse","Demônia"], acting: "Aja como um assassino: mate, cause doenças, manipule o caos.", wiki: "https://lordofthemysteries.fandom.com/wiki/Demoness_Pathway" },
    { name: "Trilha do Sacerdote Vermelho", en: "Red Priest Pathway", deity: "Calamidade da Destruição", sequences: ["Caçador","Provocador","Piromante","Conspirador","Ceifador","Cavaleiro de Ferro e Sangue","Bispo da Guerra","Bruxo do Clima","Conquistador","Sacerdote Vermelho"], acting: "Aja como um caçador: persiga, provoque, crie conspirações.", wiki: "https://lordofthemysteries.fandom.com/wiki/Red_Priest_Pathway" },
    { name: "Trilha do Paragão", en: "Paragon Pathway", deity: "Demônio do Conhecimento", sequences: ["Sábio","Arqueólogo","Avaliador","Especialista em Máquinas","Astromante","Alquimista","Erudito Arcano","Magistrado do Conhecimento","Iluminador","Paragão"], acting: "Aja como um sábio/cientista: estude, invente, crie.", wiki: "https://lordofthemysteries.fandom.com/wiki/Paragon_Pathway" },
    { name: "Trilha do Imperador Negro", en: "Black Emperor Pathway", deity: "Anarquia", sequences: ["Advogado","Bárbaro","Subornador","Barão da Corrupção","Mentor da Desordem","Conde da Queda","Mago Frenético","Duque da Entropia","Príncipe da Abolição","Imperador Negro"], acting: "Aja como um advogado: distorça leis, encontre brechas, manipule regras.", wiki: "https://lordofthemysteries.fandom.com/wiki/Black_Emperor_Pathway" },
    { name: "Trilha do Juiz", en: "Justiciar Pathway", deity: "Anarquia", sequences: ["Árbitro","Xerife","Interrogador","Juiz","Paladino Disciplinar","Mago Imperativo","Caçador do Caos","Equilibrador","Mão da Ordem","Juiz"], acting: "Aja como um árbitro: julgue, aplique leis, mantenha a ordem.", wiki: "https://lordofthemysteries.fandom.com/wiki/Justiciar_Pathway" },
    { name: "Trilha do Visionário", en: "Visionary Pathway", deity: "Deus Todo-Poderoso", sequences: ["Espectador","Telepata","Psicólogo","Místico","Manipulador de Sonhos","Feiticeiro","Dragão","Anjo","Visionário"], acting: "Aja como um espectador: observe, leia mentes, manipule emoções.", wiki: "https://lordofthemysteries.fandom.com/wiki/Visionary_Pathway" },
    { name: "Trilha do Acorrentado", en: "Prisoner Pathway", deity: "Pai dos Demônios", sequences: ["Prisioneiro","Mochileiro","Aberração","Andarilho","Ceifador","Caçador de Demônios","Anjo do Silêncio","Abominação Antiga","Pecado Divino","Acorrentado"], acting: "Aja como um prisioneiro: resista, sobreviva, suporte o sofrimento.", wiki: "https://lordofthemysteries.fandom.com/wiki/Prisoner_Pathway" },
    { name: "Trilha da Lua", en: "Moon Pathway", deity: "Deusa da Origem", sequences: ["Boticário","Domador","Vampiro","Professor de Poções","Estudioso Carmesim","Rei Bruxo","Mestre Invocador","Criador","Deusa da Beleza","Lua"], acting: "Aja como um boticário: prepare poções, cure, manipule a vida.", wiki: "https://lordofthemysteries.fandom.com/wiki/Moon_Pathway" },
    { name: "Trilha da Mãe", en: "Mother Pathway", deity: "Deusa da Origem", sequences: ["Plantador","Médico","Sacerdote da Colheita","Biólogo","Druida","Mãe Estéril","Andarilho Natural","Andarilho","Deserto","Mãe"], acting: "Aja como um plantador: cultive, nutra, conecte-se à natureza.", wiki: "https://lordofthemysteries.fandom.com/wiki/Mother_Pathway" },
    { name: "Trilha da Roda da Fortuna", en: "Wheel of Fortune Pathway", deity: "Chave da Luz", sequences: ["Monstro","Inseto","Cientista","Ocultista","Bruxo","Sem Rosto","Sábio","Sombra","Anjo","Roda da Fortuna"], acting: "Aja como um monstro/portador da sorte: manipule o destino.", wiki: "https://lordofthemysteries.fandom.com/wiki/Wheel_of_Fortune_Pathway" },
    { name: "Trilha do Abismo", en: "Abyss Pathway", deity: "Pai dos Demônios", sequences: ["Criminal","Bandido","Assassino","Diabo","Maldição","Súcubo","Conde","Duque","Rei","Abismo"], acting: "Aja como um criminoso: cometa crimes, corrompa, traga o caos.", wiki: "https://lordofthemysteries.fandom.com/wiki/Abyss_Pathway" },
    { name: "Trilha do Eremita", en: "Hermit Pathway", deity: "Demônio do Conhecimento", sequences: ["Místico","Cientista de Combate","Bruxo","Professor de Pergaminhos","Astrólogo","Misticista","Profeta","Sábio","Imperador do Conhecimento","Eremita"], acting: "Aja como um místico/eremita: isole-se, estude o oculto, busque segredos.", wiki: "https://lordofthemysteries.fandom.com/wiki/Hermit_Pathway" },
    { name: "Trilha do Caçador (Hunter)", en: "Hunter Pathway", deity: "—", sequences: ["Caçador","Rastreador","Armadilheiro","Batedor","Atirador","Sombra","Predador","Mestre da Caça","Lenda","Caçador Supremo"], acting: "Aja como um caçador: rastreie, arme emboscadas, persiga.", wiki: "https://lordofthemysteries.fandom.com/wiki/Hunter_Pathway" }
  ],

  // ========================================================
  // DIVINDADES
  // ========================================================
  deities: [
    { name: "Deusa da Noite Eterna", trueName: "Amanises", domain: "Noite, escuridão, sonhos, morte", pathway: "Trilha da Escuridão", church: "Igreja da Deusa da Noite Eterna", description: "Uma das divindades ortodoxas mais influentes. Padroeira dos Noturnos e de Tingen.", wiki: "https://lordofthemysteries.fandom.com/wiki/Evernight_Goddess" },
    { name: "Senhor das Tempestades", trueName: "Leodero", domain: "Tempestades, raios, mar", pathway: "Trilha do Tirano", church: "Igreja da Tempestade", description: "Divindade do mar e das tempestades.", wiki: "https://lordofthemysteries.fandom.com/wiki/Lord_of_Storms" },
    { name: "Sol Ardente Eterno", trueName: "Aucuses", domain: "Luz, sol, purificação", pathway: "Trilha do Sol", church: "Igreja do Sol Ardente Eterno", description: "Divindade da luz e do sol.", wiki: "https://lordofthemysteries.fandom.com/wiki/Eternal_Blazing_Sun" },
    { name: "Deus do Conhecimento e da Sabedoria", trueName: "Herabergen", domain: "Conhecimento, sabedoria, magia", pathway: "Trilha da Torre Branca", church: "Igreja do Deus do Conhecimento", description: "Divindade do conhecimento e da magia.", wiki: "https://lordofthemysteries.fandom.com/wiki/God_of_Knowledge_and_Wisdom" },
    { name: "Mãe Terra", trueName: "Lilith", domain: "Terra, natureza, fertilidade", pathway: "Trilha da Mãe", church: "Igreja da Mãe Terra", description: "Divindade da terra e da natureza.", wiki: "https://lordofthemysteries.fandom.com/wiki/Mother_Earth" },
    { name: "Deus do Combate", trueName: "Badheil", domain: "Combate, guerra, força", pathway: "Trilha do Gigante do Crepúsculo", church: "Igreja do Deus do Combate", description: "Divindade da guerra e do combate.", wiki: "https://lordofthemysteries.fandom.com/wiki/God_of_Combat" },
    { name: "Deus da Morte", trueName: "Salinger", domain: "Morte, almas, juízo", pathway: "Trilha da Morte", church: "Igreja do Deus da Morte", description: "Divindade da morte e do juízo das almas.", wiki: "https://lordofthemysteries.fandom.com/wiki/God_of_Death" }
  ],

  // ========================================================
  // ANJOS EXTERIORES
  // ========================================================
  outerDeities: [
    { name: "Mãe Árvore do Desejo", domain: "Desejo, tentação", description: "Entidade cósmica do desejo.", wiki: "https://lordofthemysteries.fandom.com/wiki/Mother_Tree_of_Desire" },
    { name: "Balbucios Inextinguíveis", domain: "Loucura, sussurros", description: "Entidade cósmica da loucura.", wiki: "https://lordofthemysteries.fandom.com/wiki/Inextinguishable_Ravings" },
    { name: "Fome Primordial", domain: "Fome, consumo", description: "Entidade cósmica da fome.", wiki: "https://lordofthemysteries.fandom.com/wiki/Primordial_Hunger" },
    { name: "Névoa Incerta", domain: "Mistério, névoa", description: "Entidade cósmica da névoa.", wiki: "https://lordofthemysteries.fandom.com/wiki/Uncertain_Mist" },
    { name: "Deusa do Destino", domain: "Destino, fatalidade", description: "Entidade cósmica do destino.", wiki: "https://lordofthemysteries.fandom.com/wiki/Goddess_of_Fate" },
    { name: "Dominador da Supernova", domain: "Estrelas, explosão", description: "Entidade cósmica das estrelas.", wiki: "https://lordofthemysteries.fandom.com/wiki/Supernova_Dominator" },
    { name: "Supervisor de Alta Dimensão", domain: "Dimensões, espaço", description: "Entidade cósmica das dimensões.", wiki: "https://lordofthemysteries.fandom.com/wiki/High-Dimensional_Overseer" },
    { name: "Monarca da Decadência", domain: "Decadência, corrupção", description: "Entidade cósmica da decadência.", wiki: "https://lordofthemysteries.fandom.com/wiki/Monarch_of_Decay" },
    { name: "Círculo da Inevitabilidade", domain: "Inevitabilidade, ciclo", description: "Entidade cósmica do ciclo inevitável.", wiki: "https://lordofthemysteries.fandom.com/wiki/Circle_of_Inevitability" },
    { name: "Deusa Mãe da Depravação", domain: "Depravação, corrupção", description: "Entidade cósmica da depravação.", wiki: "https://lordofthemysteries.fandom.com/wiki/Mother_Goddess_of_Depravity" }
  ],

  // ========================================================
  // PERSONAGENS
  // ========================================================
  protagonists: [
    { id: "klein", name: "Klein Moretti", codename: "O Louco", path: "Trilha do Louco", sequence: "Sequência 0 — Divindade", image: "🃏", short: "Transmigrador da era moderna, líder do Clube do Tarô.", history: "Zhou Mingrui transmigrou para o corpo de Klein Moretti após um ritual com o Caderno da Família Antigonus. Cauteloso, bem-humorado e justiceiro, assumiu identidades como Sherlock Moriarty, Gehrman Sparrow e Dwayne Dantès. Fundou o Clube do Tarô como 'O Louco' e percorreu a Trilha do Louco até a divindade, enfrentando Amon.", abilities: ["Marionetes","Mudança de forma","Precognição","Sorte","Clonagem"], affiliations: ["Clube do Tarô","Noturnos de Tingen"] },
    { id: "audrey", name: "Audrey Hall", codename: "A Justiça", path: "Trilha do Visionário", sequence: "Sequência 4 — Místico", image: "👁️", short: "Nobre de Backlund e membro fundadora do Clube do Tarô.", history: "Filha do Conde Hall, gentil e empática. Ingressou no mundo Beyonder após ser convocada por 'O Louco'. Segue a Trilha do Visionário, com telepatia, sonhos e ilusões.", abilities: ["Telepatia","Sonhos","Ilusões","Dragonização"], affiliations: ["Clube do Tarô","Família Hall"] },
    { id: "alger", name: "Alger Wilson", codename: "O Enforcado", path: "Trilha do Tirano", sequence: "Sequência 5 — Oceano", image: "⚓", short: "Capitão do Vingador Azul e membro fundador do Tarô.", history: "Mestiço que sofreu discriminação. Capitão do Vingador Azul, estratégico e ambicioso. Segue a Trilha do Tirano.", abilities: ["Tempestades","Raios","Domínio marítimo"], affiliations: ["Clube do Tarô","Igreja da Tempestade"] },
    { id: "leonard", name: "Leonard Mitchell", codename: "A Estrela", path: "Trilha da Escuridão", sequence: "Sequência 6 — Sem Rosto", image: "⭐", short: "Poeta e colega de Klein nos Noturnos de Tingen.", history: "Poeta descontraído e leal. Possui o Parasita Pallez Zoroast que o auxilia. Segue a Trilha da Escuridão.", abilities: ["Sonhos","Combate","Resistência mental"], affiliations: ["Clube do Tarô","Noturnos de Tingen"] },
    { id: "derrick", name: "Derrick Berg", codename: "O Sol", path: "Trilha do Sol", sequence: "Sequência 6 — Notário", image: "☀️", short: "Jovem da Cidade de Prata em busca de libertar seu povo.", history: "Veio da Cidade de Prata, na Terra Abandonada dos Deuses. Segue a Trilha do Sol. Teve destino trágico ao matar os pais corrompidos.", abilities: ["Luz","Purificação","Combate sagrado"], affiliations: ["Clube do Tarô","Cidade de Prata"] },
    { id: "forsi", name: "Forsi Wall", codename: "A Mago", path: "Trilha do Aprendiz", sequence: "Sequência 6 — Escriba", image: "📚", short: "Aprendiz de magia e membro do Clube do Tarô.", history: "Jovem de Backlund que ascende via estudo. Inteligente e criativa, segue a Trilha do Aprendiz.", abilities: ["Magia","Escriba","Feitiços"], affiliations: ["Clube do Tarô"] }
  ],

  villains: [
    { id: "amon", name: "Amon", codename: "Anjo do Tempo", path: "Trilha do Erro", sequence: "Sequência 0 — Divindade", image: "🎩", short: "Principal antagonista, mestre do engano e da fraude.", history: "Filho do Deus Sol Antigo. Um dos Reis dos Anjos. Marca registrada: monóculo e cartola. Vê humanos como brinquedos. Mestre do parasitismo, roubo de identidade e manipulação temporal.", abilities: ["Parasitismo","Roubo de identidade","Manipulação temporal","Avatares"], affiliations: ["Trilha do Erro","Reis dos Anjos"] },
    { id: "adam", name: "Adam", codename: "O Sol Antigo", path: "Trilha do Sol", sequence: "Sequência 0 — Divindade", image: "🌞", short: "Deus Sol Antigo, pai de Amon.", history: "Divindade antiga da luz e da ordem. Pai de Amon. Sua influência afeta toda a história da obra.", abilities: ["Luz absoluta","Purificação","Criação"], affiliations: ["Panteão"] },
    { id: "einhorn", name: "Einhorn", codename: "Rei dos Anjos", path: "Trilha do Tirano", sequence: "Sequência 0 — Divindade", image: "👑", short: "Rei dos Anjos da Trilha do Tirano, aliado de Amon.", history: "Arrogante e sedento por poder. Antagonista em arcos marítimos. Rival de Alger Wilson.", abilities: ["Tempestades","Raios divinos","Domínio marítimo"], affiliations: ["Reis dos Anjos"] }
  ],

  secondary: [
    { id: "dunn", name: "Dunn Smith", codename: "Capitão dos Noturnos", path: "Trilha da Escuridão", sequence: "Sequência 7 — Pesadelo", image: "🌙", short: "Capitão leal de Tingen que se sacrificou pela cidade.", history: "Figura paterna para Klein. Memória terrível, mas leal e protetor. Sacrificou-se para salvar Tingen. Epitáfio: 'O Capitão para sempre'.", abilities: ["Sonhos","Escuridão","Liderança"], affiliations: ["Noturnos de Tingen"] },
    { id: "benson", name: "Benson Moretti", codename: "—", path: "—", sequence: "—", image: "👨", short: "Irmão de Klein Moretti.", history: "Trabalhador e leal à família. Não é Beyonder, mas é âncora de humanidade para Klein.", abilities: ["—"], affiliations: ["Família Moretti"] },
    { id: "melissa", name: "Melissa Moretti", codename: "—", path: "—", sequence: "—", image: "👧", short: "Irmã de Klein Moretti.", history: "Garota inteligente e curiosa. Representa a esperança que Klein luta para preservar.", abilities: ["—"], affiliations: ["Família Moretti"] },
    { id: "azik", name: "Azik Eggers", codename: "—", path: "Trilha da Morte", sequence: "Sequência 4 — Morte", image: "🦅", short: "Misterioso Beyonder da Trilha da Morte, aliado de Klein.", history: "Homem de poucas palavras e grande lealdade. Auxilia Klein em questões de morte e mundo espiritual.", abilities: ["Comunicação com mortos","Almas","Viagem espiritual"], affiliations: ["Aliados de Klein"] },
    { id: "reinette", name: "Reinette Tinkle", codename: "—", path: "Trilha do Louco", sequence: "Sequência 5 — Marionetista", image: "🎭", short: "Beyonder da Trilha do Louco, aliada de Klein.", history: "Independente e combatente habilidosa. Parceira de confiança de Klein.", abilities: ["Marionetes","Combate"], affiliations: ["Aliados de Klein"] },
    { id: "susie", name: "Susie", codename: "—", path: "Trilha do Espectador", sequence: "Sequência 7 — Espectador", image: "🐕", short: "Cachorra de Audrey, Beyonder da Trilha do Espectador.", history: "Tornou-se Beyonder acidentalmente. Leal a Audrey, auxilia o Clube do Tarô com habilidades mentais.", abilities: ["Telepatia","Leitura mental"], affiliations: ["Família Hall","Clube do Tarô"] }
  ],

  // ========================================================
  // ORGANIZAÇÕES
  // ========================================================
  organizations: [
    { name: "Clube do Tarô", description: "Organização liderada por 'O Louco'. Membros adotam codinomes de cartas do Tarô e se reúnem em espaço espiritual.", members: ["O Louco (Klein)","A Justiça (Audrey)","O Enforcado (Alger)","A Estrela (Leonard)","O Sol (Derrick)","A Mago (Forsi)"] },
    { name: "Noturnos", description: "Ordem de Beyonders ligada à Igreja da Deusa da Noite Eterna. Protegem a humanidade de ameaças místicas.", members: ["Dunn Smith","Klein Moretti","Leonard Mitchell"] },
    { name: "Igreja da Tempestade", description: "Igreja ligada à Trilha do Tirano. Alger Wilson atuou como espião infiltrado.", members: ["Alger Wilson"] },
    { name: "Ordem Aurora", description: "Organização secreta que busca ascensão Beyonder. Klein se infiltrou nela.", members: ["Klein Moretti (infiltrado)"] },
    { name: "Igreja da Deusa da Noite Eterna", description: "Igreja ligada à Trilha da Escuridão, responsável pelos Noturnos.", members: ["Dunn Smith","Klein Moretti","Leonard Mitchell"] },
    { name: "Cidade de Prata", description: "Cidade na Terra Abandonada dos Deuses, assolada por escuridão e maldição. Lar de Derrick Berg.", members: ["Derrick Berg"] }
  ],

  // ========================================================
  // GLOSSÁRIO
  // ========================================================
  glossary: [
    { term: "Beyonder", definition: "Indivíduo que consome poções e segue uma trilha de sequências para obter poderes sobrenaturais." },
    { term: "Sequência", definition: "Nível de poder de um Beyonder, de 9 (mais baixo) a 0 (divindade)." },
    { term: "Trilha (Pathway)", definition: "Caminho de sequências que um Beyonder segue, com poderes e temas específicos." },
    { term: "Transmigração", definition: "Transferência de consciência entre corpos ou mundos, como ocorreu com Klein." },
    { term: "Clube do Tarô", definition: "Organização liderada por O Louco, com membros que adotam codinomes de cartas do Tarô." },
    { term: "Terra Abandonada dos Deuses", definition: "Região isolada e amaldiçoada, lar da Cidade de Prata." },
    { term: "Cidade de Prata", definition: "Cidade na Terra Abandonada dos Deuses, assolada por escuridão e maldição." },
    { term: "Poção", definition: "Substância mágica consumida por Beyonders para avançar de sequência." },
    { term: "Monóculo", definition: "Acessório marca registrada de Amon, o Anjo do Tempo." },
    { term: "Caderno da Família Antigonus", definition: "Artefato envolvido no ritual que causou a transmigração de Klein." },
    { term: "Reis dos Anjos", definition: "Seres extremamente poderosos, abaixo apenas das divindades." },
    { term: "Espaço Espiritual", definition: "Dimensão onde o Clube do Tarô se reúne, acessível apenas por convocação de O Louco." },
    { term: "Parasita", definition: "Entidade que habita o corpo ou mente de um Beyonder, como o Parasita do Velho de Leonard." },
    { term: "Dragonização", definition: "Habilidade da Trilha do Visionário que permite transformar-se parcialmente em dragão." },
    { term: "Atuação (Acting Method)", definition: "Método de digerir a poção incorporando as características da sequência." }
  ],

  // ========================================================
  // TEORIAS DOS FÃS
  // ========================================================
  fanTheories: [
    { character: "Klein Moretti", title: "Klein conhecia o 0-08 no passado?", source: "Gear Anime / Geek Brasil", summary: "Fãs teorizam que Klein pode ter tido contato prévio com a entidade 0-08 em uma timeline passada. A base são similaridades comportamentais e estratégicas entre os dois." },
    { character: "Klein Moretti", title: "Klein perdeu sua humanidade no final?", source: "Comunidade (Taobao Guide)", summary: "Debate sobre o final: alguns argumentam que Klein se tornou um deus frio; outros defendem que manteve sua identidade ancorada nas memórias de Zhou Mingrui." },
       { character: "Amon", title: "Amon como 'criança' de Grisha", source: "Tumblr", summary: "Análise sugere paralelo entre Amon e outras entidades ligadas ao Criador Original. Grisha tentava recriar Zhou Mingrui em diferentes 'filhos', e Amon seria uma dessas tentativas." },
    { character: "Leonard Mitchell", title: "O parasita Pallez Zoroast", source: "Ananta Wiki / Fandom", summary: "Leonard abriga o parasita Pallez Zoroast, um Anjo da família Zoroast, que o orienta no Método de Atuação e em técnicas de investigação." },
    { character: "Audrey Hall", title: "Audrey 'OOC' em Circle of Inevitability?", source: "NGA (fórum chinês)", summary: "Discussão sobre a caracterização de Audrey na sequência da obra. Alguns fãs argumentam que ela sofreu descaracterização; outros defendem que é progressão natural." },
    { character: "Dunn Smith", title: "O relacionamento de Dunn com Daly Simone", source: "Ananta Wiki / Site oficial do jogo", summary: "A relação trágica entre Dunn e Daly é discutida pelos fãs. O jogo oficial confirmou uma storyline original que dá aos dois uma segunda chance." },
    { character: "Emlyn White", title: "A origem da fé de Emlyn na Mãe Terra", source: "Moegirlpedia", summary: "Emlyn foi preso e sofreu sugestão psicológica para limpar a igreja diariamente, o que o levou a acreditar na Mãe Terra. Fãs discutem se sua fé é genuína." }
  ],

  // ========================================================
  // HISTÓRIA DO MANGÁ/ANIME
  // ========================================================
  manhuaHistory: {
    title: "História da Adaptação (Mangá/Anime)",
    warning: "O manhua de Lord of the Mysteries foi cancelado no capítulo 65. Ele adaptou apenas parte do primeiro volume da web novel. Não existe uma adaptação completa em mangá do capítulo 0 ao último. A história completa está na web novel (1.394 capítulos).",
    facts: [
      { label: "Status do manhua original", value: "Cancelado no capítulo 65" },
      { label: "Cobertura da história", value: "Adaptou até aproximadamente o capítulo 104 do primeiro volume da novel" },
      { label: "Reboot", value: "Em 2025 houve um reboot do manhua para acompanhar o anime" },
      { label: "História completa", value: "A web novel tem 8 volumes e 1.394 capítulos, concluída em abril de 2020" }
    ],
    volumes: [
      { volume: "Volume 1 — Palhaço", chapters: "1-213", note: "Base do manhua e do anime" },
      { volume: "Volume 2 — Sem Rosto", chapters: "214-482", note: "Sherlock Moriarty em Backlund" },
      { volume: "Volume 3 — Viajante", chapters: "483-732", note: "Gehrman Sparrow no mar" },
      { volume: "Volume 4 — Inominável", chapters: "733-946", note: "Dwayne Dantès e vingança" },
      { volume: "Volume 5 — Sacerdote Vermelho", chapters: "947-1150", note: "Grande Nevoeiro e guerra" },
      { volume: "Volume 6 — Buscador da Luz", chapters: "1151-1266", note: "Terra Abandonada dos Deuses" },
      { volume: "Volume 7 — Enforcado", chapters: "1267-1353", note: "—" },
      { volume: "Volume 8 — O Louco", chapters: "1354-1394", note: "Final da história" }
    ]
  },

  // ========================================================
  // BANCO DE PERGUNTAS DO QUIZ (sorteio aleatório)
  // ========================================================
  quizBank: [
    { q: "Quem é o protagonista de Lord of the Mysteries?", options: ["Amon", "Klein Moretti", "Audrey Hall", "Alger Wilson"], answer: "Klein Moretti", category: "Personagens" },
    { q: "Qual é o codinome de Audrey Hall no Clube do Tarô?", options: ["A Justiça", "O Enforcado", "O Sol", "A Morte"], answer: "A Justiça", category: "Personagens" },
    { q: "Qual acessório é a marca registrada de Amon?", options: ["Um chapéu-coco", "Um monóculo", "Uma bengala", "Uma máscara"], answer: "Um monóculo", category: "Personagens" },
    { q: "Quem é o irmão de Klein Moretti?", options: ["Benson", "Leonard", "Dunn", "Azik"], answer: "Benson", category: "Personagens" },
    { q: "Quem sacrificou-se para proteger Tingen?", options: ["Alger Wilson", "Dunn Smith", "Leonard Mitchell", "Forsi Wall"], answer: "Dunn Smith", category: "Personagens" },
    { q: "Qual é o codinome de Alger Wilson no Clube do Tarô?", options: ["O Enforcado", "A Estrela", "O Sol", "A Mago"], answer: "O Enforcado", category: "Personagens" },
    { q: "Quem é o pai de Amon?", options: ["Adam", "Einhorn", "Dunn Smith", "Azik Eggers"], answer: "Adam", category: "Personagens" },
    { q: "Qual é a trilha seguida por Azik Eggers?", options: ["Trilha da Morte", "Trilha do Sol", "Trilha do Louco", "Trilha do Erro"], answer: "Trilha da Morte", category: "Personagens" },
    { q: "Quem é a cachorra Beyonder de Audrey Hall?", options: ["Susie", "Reinette", "Melissa", "Forsi"], answer: "Susie", category: "Personagens" },
    { q: "Qual é o codinome de Leonard Mitchell no Clube do Tarô?", options: ["A Estrela", "A Justiça", "O Sol", "A Mago"], answer: "A Estrela", category: "Personagens" },
    { q: "De onde vem Derrick Berg?", options: ["Cidade de Prata", "Backlund", "Tingen", "Ilha Primitiva"], answer: "Cidade de Prata", category: "Personagens" },
    { q: "Qual personagem possui o Parasita Pallez Zoroast?", options: ["Leonard Mitchell", "Klein Moretti", "Alger Wilson", "Dunn Smith"], answer: "Leonard Mitchell", category: "Personagens" },
    { q: "Qual é a Sequência 9 do Caminho do Louco?", options: ["Vidente", "Palhaço", "Mago", "Marionetista"], answer: "Vidente", category: "Caminhos" },
    { q: "Qual é a Sequência 0 do Caminho do Louco?", options: ["O Louco", "Servo dos Mistérios", "Invocador de Milagres", "Erudito do Passado"], answer: "O Louco", category: "Caminhos" },
    { q: "Qual é a Sequência 9 do Caminho do Erro?", options: ["Ladrão", "Trapaceiro", "Parasita", "Verme do Tempo"], answer: "Ladrão", category: "Caminhos" },
    { q: "Qual é a Sequência 0 do Caminho do Sol?", options: ["Sol", "Anjo Branco", "Buscador da Luz", "Sem Sombra"], answer: "Sol", category: "Caminhos" },
    { q: "Qual é a Sequência 9 do Caminho do Tirano?", options: ["Marinheiro", "Navegador", "Rei do Mar", "Tirano"], answer: "Marinheiro", category: "Caminhos" },
    { q: "Qual é a Sequência 0 do Caminho do Visionário?", options: ["Visionário", "Dragão", "Anjo", "Espectador"], answer: "Visionário", category: "Caminhos" },
    { q: "Quantas sequências tem um caminho completo (9 até 0)?", options: ["10", "9", "8", "12"], answer: "10", category: "Caminhos" },
    { q: "Qual é a Sequência 9 do Caminho da Morte?", options: ["Coveiro", "Médium", "Barqueiro", "Morte"], answer: "Coveiro", category: "Caminhos" },
    { q: "Qual é a Sequência 0 do Caminho do Erro?", options: ["Erro", "Verme do Tempo", "Parasita", "Ladrão de Sonhos"], answer: "Erro", category: "Caminhos" },
    { q: "Qual caminho pertence ao grupo do 'Deus Todo-Poderoso'?", options: ["Visionário", "Louco", "Erro", "Morte"], answer: "Visionário", category: "Caminhos" },
    { q: "Quem é a Deusa da Noite Eterna?", options: ["Amanises", "Leodero", "Aucuses", "Lilith"], answer: "Amanises", category: "Divindades" },
    { q: "Quem é o Senhor das Tempestades?", options: ["Leodero", "Amanises", "Herabergen", "Salinger"], answer: "Leodero", category: "Divindades" },
    { q: "Quem é o Sol Ardente Eterno?", options: ["Aucuses", "Leodero", "Lilith", "Badheil"], answer: "Aucuses", category: "Divindades" },
    { q: "Quem é a Mãe Terra?", options: ["Lilith", "Amanises", "Aucuses", "Salinger"], answer: "Lilith", category: "Divindades" },
    { q: "Quem é o Deus do Combate?", options: ["Badheil", "Leodero", "Herabergen", "Salinger"], answer: "Badheil", category: "Divindades" },
    { q: "Quem é o Deus da Morte?", options: ["Salinger", "Amanises", "Aucuses", "Lilith"], answer: "Salinger", category: "Divindades" },
    { q: "Qual é o nome verdadeiro de 'O Louco'?", options: ["Klein Moretti", "Amon", "Adam", "Alger Wilson"], answer: "Klein Moretti", category: "Divindades" },
    { q: "Quem fundou o Clube do Tarô?", options: ["Klein Moretti", "Audrey Hall", "Alger Wilson", "Dunn Smith"], answer: "Klein Moretti", category: "Organizações" },
    { q: "A qual igreja os Noturnos estão ligados?", options: ["Igreja da Deusa da Noite Eterna", "Igreja da Tempestade", "Igreja do Sol Ardente", "Igreja da Mãe Terra"], answer: "Igreja da Deusa da Noite Eterna", category: "Organizações" },
    { q: "Qual organização Alger Wilson espiou?", options: ["Igreja da Tempestade", "Clube do Tarô", "Noturnos", "Ordem Aurora"], answer: "Igreja da Tempestade", category: "Organizações" },
    { q: "O que é um Beyonder?", options: ["Indivíduo que consome poções para obter poderes", "Um tipo de arma", "Um deus", "Um artefato"], answer: "Indivíduo que consome poções para obter poderes", category: "Glossário" },
    { q: "O que é o Método de Atuação?", options: ["Atuar para digerir a poção", "Um tipo de combate", "Uma organização", "Um artefato"], answer: "Atuar para digerir a poção", category: "Glossário" },
    { q: "O que é o Espaço Espiritual?", options: ["Dimensão onde o Clube do Tarô se reúne", "Um planeta", "Uma cidade", "Um artefato"], answer: "Dimensão onde o Clube do Tarô se reúne", category: "Glossário" }
  ]
};